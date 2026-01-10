from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import uuid

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Temporary in-memory storage (replace with database in production)
tasks = {}

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    status = request.args.get('status')
    user_role = request.headers.get('X-User-Role')
    user_id = request.headers.get('X-User-Id')

    filtered_tasks = []
    for task in tasks.values():
        # Filter by status if specified
        if status and task['status'] != status:
            continue
            
        # Filter by user role and ownership
        if user_role == 'staff' and task['createdBy'] != user_id:
            continue
            
        filtered_tasks.append(task)

    return jsonify(filtered_tasks)

@app.route('/api/tasks', methods=['POST'])
def create_task():
    data = request.json
    user_id = request.headers.get('X-User-Id')
    
    if not all(key in data for key in ['title', 'description', 'location', 'budget']):
        return jsonify({'error': 'Missing required fields'}), 400

    task_id = str(uuid.uuid4())
    task = {
        'id': task_id,
        'title': data['title'],
        'description': data['description'],
        'location': data['location'],
        'budget': float(data['budget']),
        'status': 'pending',
        'createdBy': user_id,
        'evidenceUrls': [],
        'createdAt': datetime.utcnow().isoformat(),
        'updatedAt': datetime.utcnow().isoformat(),
        'priority': data.get('priority', 'medium'),
        'deadline': data.get('deadline'),
        'comments': []
    }
    
    tasks[task_id] = task
    return jsonify(task), 201

@app.route('/api/tasks/<task_id>', methods=['PUT'])
def update_task(task_id):
    if task_id not in tasks:
        return jsonify({'error': 'Task not found'}), 404

    data = request.json
    task = tasks[task_id]
    user_role = request.headers.get('X-User-Role')
    user_id = request.headers.get('X-User-Id')

    # Validate permissions
    if user_role == 'staff' and task['createdBy'] != user_id:
        return jsonify({'error': 'Unauthorized'}), 403

    # Update allowed fields
    allowed_fields = ['title', 'description', 'location', 'budget', 'priority', 'deadline']
    for field in allowed_fields:
        if field in data:
            task[field] = data[field]

    # Special handling for status changes
    if 'status' in data:
        new_status = data['status']
        if not _is_valid_status_transition(task['status'], new_status, user_role):
            return jsonify({'error': 'Invalid status transition'}), 400
        
        task['status'] = new_status
        if new_status == 'approved':
            task['approvedBy'] = user_id

    task['updatedAt'] = datetime.utcnow().isoformat()
    return jsonify(task)

@app.route('/api/tasks/<task_id>/comments', methods=['POST'])
def add_comment(task_id):
    if task_id not in tasks:
        return jsonify({'error': 'Task not found'}), 404

    data = request.json
    user_id = request.headers.get('X-User-Id')
    user_role = request.headers.get('X-User-Role')

    if not data.get('content'):
        return jsonify({'error': 'Comment content is required'}), 400

    comment = {
        'id': str(uuid.uuid4()),
        'taskId': task_id,
        'userId': user_id,
        'userRole': user_role,
        'content': data['content'],
        'createdAt': datetime.utcnow().isoformat()
    }

    tasks[task_id]['comments'].append(comment)
    return jsonify(comment), 201

def _is_valid_status_transition(current_status, new_status, user_role):
    # Define valid transitions based on user role
    valid_transitions = {
        'admin': {
            'pending': ['approved', 'rejected'],
            'approved': ['in_progress'],
            'evidence_submitted': ['completed', 'rejected']
        },
        'staff': {
            'in_progress': ['evidence_submitted']
        }
    }

    allowed_transitions = valid_transitions.get(user_role, {}).get(current_status, [])
    return new_status in allowed_transitions

if __name__ == '__main__':
    app.run(debug=True, port=5000)
