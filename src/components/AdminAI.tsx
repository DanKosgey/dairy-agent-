import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Shield,
  BarChart3,
  AlertTriangle,
  TrendingUp,
  Users,
  DollarSign,
  Database,
  Brain,
  Activity,
  Zap,
  Target,
  Award,
  Clock
} from "lucide-react";
import { logger } from '../lib/logger';
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import '../styles/theme.css';
import { useTheme } from '../contexts/ThemeContext';
import { AnalyticsDashboard } from './analytics/AnalyticsDashboard';

interface AdminMessage {
  id: string;
  text: string;
  sender: 'admin' | 'ai';
  timestamp: Date;
  type: 'query' | 'analysis';
  isStreaming?: boolean;
}

interface AdminInsight {
  id: string;
  title: string;
  content: string;
  type: 'performance' | 'financial' | 'operational' | 'predictive' | 'analytics' | 'anomaly';
  priority: 'critical' | 'high' | 'medium' | 'low';
  timestamp: Date;
  affectedFarmers: number;
  actionRequired: boolean;
}

interface AINotification {
  type: string;
  title: string;
  description: string;
  urgency: 'high' | 'medium' | 'low';
  timestamp: Date;
}

const AdminAI = () => {
  const { themeConfig } = useTheme();
  
  // State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat'>('dashboard');
  const [notifications, setNotifications] = useState<AINotification[]>([]);
  const [insights, setInsights] = useState<AdminInsight[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([
    {
      id: '1',
      text: "🌟 Welcome to DairyChain Pro AI Assistant!\n\nI'm your advanced analytics partner with real-time access to:\n• Cross-farm performance metrics\n• Financial analytics & optimization\n• Predictive modeling & trends\n• Risk assessment & alerts\n\nHow can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'query'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline'; // Use 'outline' for better visibility
      default: return 'default';
    }
  };

  useEffect(() => {
    logger.debug('AdminAI component mounted');
    // Simulating real-time AI notifications with more specific insights
    const mockNotifications: AINotification[] = [
      {
        type: 'analytics',
        title: 'Cross-Farm Performance Update',
        description: 'Northern region farms showing 23% higher milk yield compared to southern region. Recommended best practice sharing between regions.',
        urgency: 'medium',
        timestamp: new Date()
      },
      {
        type: 'analytics',
        title: 'Resource Optimization Alert',
        description: 'Feed efficiency variance detected across farms. Top performing farms using 15% less feed for similar output.',
        urgency: 'medium',
        timestamp: new Date()
      },
      {
        type: 'prediction',
        title: 'Q3 Revenue Forecast',
        description: 'AI projects 18% revenue growth in Q3 based on current production trends and market conditions.',
        urgency: 'low',
        timestamp: new Date()
      },
      {
        type: 'prediction',
        title: 'Production Trend Analysis',
        description: 'Seasonal production pattern identified: Expected 12% increase in milk production next month.',
        urgency: 'low',
        timestamp: new Date()
      },
      {
        type: 'risk',
        title: 'Supply Chain Risk Alert',
        description: 'Potential feed supplier disruption detected. Recommend increasing safety stock by 20%.',
        urgency: 'high',
        timestamp: new Date()
      },
      {
        type: 'risk',
        title: 'Weather Impact Warning',
        description: 'Upcoming heat wave may affect milk production. Deploying automated cooling system protocols.',
        urgency: 'high',
        timestamp: new Date()
      },
      {
        type: 'performance',
        title: 'Farm Efficiency Leaders',
        description: 'Top 5 farms identified with exceptional resource utilization. Scheduling best practice sharing sessions.',
        urgency: 'medium',
        timestamp: new Date()
      },
      {
        type: 'performance',
        title: 'Equipment Efficiency Analysis',
        description: 'Automated milking systems showing 25% higher throughput in modernized facilities.',
        urgency: 'low',
        timestamp: new Date()
      }
    ];

    setNotifications(mockNotifications);
    return () => {
      logger.debug('AdminAI component unmounted');
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const adminMessage: AdminMessage = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'admin',
      timestamp: new Date(),
      type: 'query'
    };

    setMessages(prev => [...prev, adminMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsLoading(true);

    // Create placeholder for streaming response
    const aiMessageId = (Date.now() + 1).toString();
    const streamingMessage: AdminMessage = {
      id: aiMessageId,
      text: '',
      sender: 'ai',
      timestamp: new Date(),
      type: 'analysis',
      isStreaming: true
    };

    setMessages(prev => [...prev, streamingMessage]);

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyDuPQDv02JYWlLXm7ABBH3jP0er_TVjt30`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the **Senior AI Analytics Director** for DairyChain Pro - a comprehensive dairy farm management ecosystem. You have executive-level access to:

**🎯 STRATEGIC DATASETS:**
- Real-time production metrics from 150+ dairy farms
- Financial performance data (revenue: KSh 45M+ monthly)
- Quality control systems (Grade A: 78%, Grade B: 18%, Grade C: 4%)
- Farmer onboarding pipeline (127 active, 23 pending KYC)
- Collection center operations (5 centers, 2,800L+ daily capacity)
- Predictive models for demand forecasting and risk assessment

**📊 CURRENT METRICS SNAPSHOT:**
- Daily Collection: 2,847L (↑8% vs yesterday)
- Active Farmers: 127 (92% retention rate)
- Average Quality Score: 4.2/5.0
- Monthly Revenue: KSh 3.2M (↑15% growth)
- Payment Processing: 94% on-time rate

**🚀 ADMIN QUERY:** "${currentInput}"

**RESPONSE REQUIREMENTS:**
• Provide executive-level strategic insights with specific KPIs
• Include cross-farm comparative analysis and benchmarking
• Offer actionable recommendations with ROI projections
• Highlight risk factors and mitigation strategies
• Use professional tone with data-driven conclusions
• Include relevant percentages, growth rates, and financial metrics
• Structure response with clear headings and bullet points
• Limit to 2-3 focused paragraphs for executive briefing format

Generate a comprehensive strategic analysis befitting a senior dairy industry executive.`
            }]
          }],
          generationConfig: {
            temperature: 0.3,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const finalText = data.candidates[0].content.parts[0].text;
        
        // Update the streaming message with final content
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessageId 
            ? { ...msg, text: finalText, isStreaming: false }
            : msg
        ));
      } else {
        throw new Error('Invalid response format from AI service');
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      const errorMessage = "🚨 **AI Analytics Service Temporarily Unavailable**\n\nExperiencing connectivity issues with the executive intelligence system. Please retry your query or contact technical operations for immediate assistance with critical administrative decisions.";
      
      setMessages(prev => prev.map(msg => 
        msg.id === aiMessageId 
          ? { ...msg, text: errorMessage, isStreaming: false }
          : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const generateInsight = async (type: 'performance' | 'financial' | 'operational' | 'predictive') => {
    setIsLoading(true);
    try {
      const prompts = {
        performance: "Generate an executive performance analysis report covering cross-farm production efficiency, quality metrics benchmarking, farmer performance rankings, and strategic improvement recommendations. Include specific KPIs and comparative data.",
        financial: "Create a comprehensive financial intelligence report analyzing revenue trends, profit margins, cost optimization opportunities, payment patterns, and quarterly projections. Focus on strategic financial insights for executive decision-making.",
        operational: "Conduct operational excellence analysis covering collection center efficiency, logistics optimization, quality control processes, equipment utilization, and bottleneck identification. Provide strategic operational recommendations.",
        predictive: "Generate strategic predictive analysis including quarterly production forecasts, market demand predictions, seasonal adjustment strategies, risk assessments, and growth opportunity identification for executive planning."
      };

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyDuPQDv02JYWlLXm7ABBH3jP0er_TVjt30`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `As the Senior AI Analytics Director for DairyChain Pro dairy management platform with 150+ farms, ${prompts[type]}

              Use these realistic industry benchmarks and metrics:
              - Production efficiency: 85-95% of theoretical maximum
              - Quality distribution: Grade A (75-80%), Grade B (15-20%), Grade C (5%)
              - Financial margins: 15-25% profit margin typical
              - Operational efficiency: 90%+ uptime target
              
              Provide executive-level insights with specific metrics, percentages, ROI projections, and strategic recommendations. Format as a professional executive briefing.`
            }]
          }]
        })
      });

      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const newInsight: AdminInsight = {
          id: Date.now().toString(),
          title: `${type.charAt(0).toUpperCase() + type.slice(1)} Intelligence Report`,
          content: data.candidates[0].content.parts[0].text,
          type: type,
          priority: type === 'predictive' ? 'high' : 'medium',
          timestamp: new Date(),
          affectedFarmers: Math.floor(Math.random() * 150) + 50,
          actionRequired: ['operational', 'predictive'].includes(type)
        };
        setInsights(prev => [newInsight, ...prev]);
      }
    } catch (error) {
      console.error('Error generating insight:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestedQuery = (query: string) => {
    setInputMessage(query);
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'performance': return <BarChart3 className="h-4 w-4" />;
      case 'financial': return <DollarSign className="h-4 w-4" />;
      case 'operational': return <Activity className="h-4 w-4" />;
      case 'predictive': return <Brain className="h-4 w-4" />;
      case 'anomaly': return <AlertTriangle className="h-4 w-4" />;
      default: return <TrendingUp className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-gradient-to-r from-red-50 to-red-100 border-red-300 text-red-900';
      case 'high': return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300 text-orange-900';
      case 'medium': return 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300 text-blue-900';
      case 'low': return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300 text-gray-900';
      default: return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300 text-gray-900';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500 text-white border-red-600 animate-pulse';
      case 'high': return 'bg-orange-500 text-white border-orange-600';
      case 'medium': return 'bg-blue-500 text-white border-blue-600';
      case 'low': return 'bg-gray-500 text-white border-gray-600';
      default: return 'bg-gray-500 text-white border-gray-600';
    }
  };

  const getInsightAction = (type: string) => {
    switch (type) {
      case 'performance': return 'Share Best Practices';
      case 'financial': return 'Optimize Revenue';
      case 'operational': return 'Schedule Maintenance';
      case 'predictive': return 'Plan Ahead';
      case 'anomaly': return 'Investigate Issue';
      default: return 'Take Action';
    }
  };

  // Add comprehensive reporting and interactive query system
  const generateDailySummary = () => {
    return {
      revenue: 'KSh 3.2M (↑15% growth)',
      production: '2,847L (↑8% vs yesterday)',
      anomalies: 3,
      risks: 2,
      topFarm: 'Farm #12 (Efficiency: 95%)',
    };
  };

  const handleOwnerQuery = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyDuPQDv02JYWlLXm7ABBH3jP0er_TVjt30`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the AI advisor for DairyChain Pro. Answer the following query comprehensively: "${query}"`
            }]
          }]
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const answer = data.candidates[0].content.parts[0].text;
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: answer,
          sender: 'ai',
          timestamp: new Date(),
          type: 'analysis'
        }]);
      }
    } catch (error) {
      console.error('Error handling owner query:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Add logging to state changes and events
  const handleEvent = (event: any) => {
    logger.info('Admin AI event triggered', { event });
    // existing event handling code
  };

  // Add performance monitoring
  logger.time('AdminAI Render');

  // Enhanced AI Command Center with improved interactivity and visual appeal
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900 dark:to-green-800">
      <div className="max-w-[1920px] mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Executive Analytics Center</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'dashboard'
                  ? 'bg-green-600 text-white'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              Analytics Dashboard
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'chat'
                  ? 'bg-green-600 text-white'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              AI Assistant
            </button>
          </div>
        </div>

        {/* Main Content */}
        {activeTab === 'dashboard' ? (
          <AnalyticsDashboard />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* AI Chat Interface */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="h-[600px] flex flex-col">
                  <div className="flex-1 overflow-y-auto space-y-4">
                    {messages.map(message => (
                      <div
                        key={message.id}
                        className={`p-4 rounded-lg ${
                          message.sender === 'ai'
                            ? 'bg-green-50 dark:bg-green-900'
                            : 'bg-blue-50 dark:bg-blue-900 ml-4'
                        }`}
                      >
                        <p className="whitespace-pre-line">{message.text}</p>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                      placeholder="Ask for analytics insights..."
                      className="flex-1 p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={isLoading || !inputMessage.trim()}
                      className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Analytics</h3>
                <div className="space-y-2">
                  {[
                    "📊 Cross-farm performance analysis",
                    "💰 Revenue optimization insights",
                    "🎯 Top/Bottom performers report",
                    "🔮 Production forecast",
                    "⚠️ Risk assessment",
                    "📈 Year-over-year comparison"
                  ].map((query, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputMessage(query);
                        setActiveTab('chat');
                      }}
                      className="w-full p-2 text-left rounded-lg hover:bg-green-50 dark:hover:bg-green-900 transition-colors"
                    >
                      {query}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAI;
