// BigDaddyGEngine/optimization/AgentMetricsLogger.ts - Performance Tracking for Self-Optimizing Agent Mesh
import { OrchestratorStep, OrchestrationGraph } from '../MultiAgentOrchestrator';

export interface AgentMetrics {
  agentId: string;
  totalRuns: number;
  successfulRuns: number;
  failedRuns: number;
  averageLatency: number;
  averageConfidence: number;
  averageTokens: number;
  averageMemoryUsage: number;
  successRate: number;
  lastRun: number;
  performanceScore: number;
  trend: 'improving' | 'stable' | 'declining';
    totalExecutions?: number;
    memoryUsage?: number;
    lastActivity?: number;
}

export interface PerformanceSnapshot {
  timestamp: number;
  agentId: string;
  latency: number;
  confidence: number;
  tokens: number;
  memoryUsage: number;
  success: boolean;
  context: {
    prompt: string;
    output: string;
    agentConfig: any;
  };
}

export interface OptimizationSignal {
  agentId: string;
  signal: 'improve' | 'maintain' | 'degrade' | 'prune';
  confidence: number;
  reasoning: string;
  suggestedActions: string[];
}

export class AgentMetricsLogger {
  private metrics: Map<string, AgentMetrics> = new Map();
  private snapshots: PerformanceSnapshot[] = [];
  private optimizationSignals: OptimizationSignal[] = [];

  /**
   * Log a performance snapshot for an agent
   */
  logSnapshot(snapshot: PerformanceSnapshot): void {
    this.snapshots.push(snapshot);
    this.updateAgentMetrics(snapshot);
    this.generateOptimizationSignals(snapshot);
  }

  /**
   * Log orchestration step performance
   */
  logStep(step: OrchestratorStep, success: boolean, context?: any): void {
    const snapshot: PerformanceSnapshot = {
      timestamp: Date.now(),
      agentId: step.agentId,
      latency: step.durationMs,
      confidence: step.confidence || 0,
      tokens: step.tokens || 0,
      memoryUsage: step.memoryUsage || 0,
      success,
      context: {
        prompt: step.input,
        output: step.output,
        agentConfig: context || {}
      }
    };

    this.logSnapshot(snapshot);
  }

  /**
   * Log orchestration graph performance
   */
  logOrchestrationGraph(graph: OrchestrationGraph): void {
    for (const step of graph.steps) {
      this.logStep(step, graph.success, { orchestrationId: graph.id });
    }
  }

  /**
   * Get metrics for a specific agent
   */
  getAgentMetrics(agentId: string): AgentMetrics | null {
    return this.metrics.get(agentId) || null;
  }

  /**
   * Get all agent metrics
   */
  getAllMetrics(): AgentMetrics[] {
    return Array.from(this.metrics.values());
  }

  /**
   * Get optimization signals
   */
  getOptimizationSignals(): OptimizationSignal[] {
    return [...this.optimizationSignals];
  }

  /**
   * Get performance trends for an agent
   */
  getPerformanceTrend(agentId: string, windowSize: number = 10): {
    trend: 'improving' | 'stable' | 'declining';
    totalExecutions?: number;
    memoryUsage?: number;
    lastActivity?: number;
    slope: number;
    confidence: number;
  } {
    const agentSnapshots = this.snapshots
      .filter(s => s.agentId === agentId)
      .slice(-windowSize)
      .sort((a, b) => a.timestamp - b.timestamp);

    if (agentSnapshots.length < 3) {
      return { trend: 'stable', slope: 0, confidence: 0 };
    }

    const performanceScores = agentSnapshots.map(s => 
      (s.confidence * 0.4) + ((s.success ? 1 : 0) * 0.3) + ((1000 / s.latency) * 0.3)
    );

    const slope = this.calculateSlope(performanceScores);
    const confidence = this.calculateTrendConfidence(performanceScores);

    let trend: 'improving' | 'stable' | 'declining' = 'stable';
    if (slope > 0.1 && confidence > 0.7) trend = 'improving';
    else if (slope < -0.1 && confidence > 0.7) trend = 'declining';

    return { trend, slope, confidence };
  }

  /**
   * Get top performing agents
   */
  getTopPerformers(limit: number = 5): AgentMetrics[] {
    return this.getAllMetrics()
      .sort((a, b) => b.performanceScore - a.performanceScore)
      .slice(0, limit);
  }

  /**
   * Get underperforming agents
   */
  getUnderperformers(threshold: number = 0.5): AgentMetrics[] {
    return this.getAllMetrics()
      .filter(m => m.performanceScore < threshold)
      .sort((a, b) => a.performanceScore - b.performanceScore);
  }

  /**
   * Clear old snapshots to manage memory
   */
  cleanup(maxSnapshots: number = 1000): void {
    if (this.snapshots.length <= maxSnapshots) return;

    // Keep most recent snapshots
    this.snapshots = this.snapshots
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, maxSnapshots);

    // Rebuild metrics from remaining snapshots
    this.rebuildMetrics();
  }

  /**
   * Get system-wide performance statistics
   */
  getSystemStats(): {
    totalAgents: number;
    averagePerformance: number;
    systemHealth: 'excellent' | 'good' | 'fair' | 'poor';
    optimizationOpportunities: number;
    totalExecutions: number;
    successRate: number;
    averageExecutionTime: number;
  } {
    const allMetrics = this.getAllMetrics();
    const totalAgents = allMetrics.length;
    const averagePerformance = allMetrics.reduce((sum, m) => sum + m.performanceScore, 0) / totalAgents;
    const optimizationOpportunities = this.optimizationSignals.length;

    let systemHealth: 'excellent' | 'good' | 'fair' | 'poor' = 'excellent';
    if (averagePerformance < 0.8) systemHealth = 'good';
    if (averagePerformance < 0.6) systemHealth = 'fair';
    if (averagePerformance < 0.4) systemHealth = 'poor';

    const totalExecutions = allMetrics.reduce((sum, m) => sum + m.totalRuns, 0);
    const successRate = allMetrics.reduce((sum, m) => sum + m.successRate, 0) / totalAgents;
    const averageExecutionTime = allMetrics.reduce((sum, m) => sum + m.averageLatency, 0) / totalAgents;

    return {
      totalAgents,
      averagePerformance,
      systemHealth,
      optimizationOpportunities,
      totalExecutions,
      successRate,
      averageExecutionTime
    };
  }

  // Private methods

  private updateAgentMetrics(snapshot: PerformanceSnapshot): void {
    const existing = this.metrics.get(snapshot.agentId);
    
    if (!existing) {
      const newMetrics: AgentMetrics = {
        agentId: snapshot.agentId,
        totalRuns: 1,
        successfulRuns: snapshot.success ? 1 : 0,
        failedRuns: snapshot.success ? 0 : 1,
        averageLatency: snapshot.latency,
        averageConfidence: snapshot.confidence,
        averageTokens: snapshot.tokens,
        averageMemoryUsage: snapshot.memoryUsage,
        successRate: snapshot.success ? 1 : 0,
        lastRun: snapshot.timestamp,
        performanceScore: this.calculatePerformanceScore(snapshot),
        trend: 'stable'
      };
      
      this.metrics.set(snapshot.agentId, newMetrics);
    } else {
      // Update existing metrics
      const totalRuns = existing.totalRuns + 1;
      const successfulRuns = existing.successfulRuns + (snapshot.success ? 1 : 0);
      const failedRuns = existing.failedRuns + (snapshot.success ? 0 : 1);
      
      const newMetrics: AgentMetrics = {
        ...existing,
        totalRuns,
        successfulRuns,
        failedRuns,
        averageLatency: (existing.averageLatency * existing.totalRuns + snapshot.latency) / totalRuns,
        averageConfidence: (existing.averageConfidence * existing.totalRuns + snapshot.confidence) / totalRuns,
        averageTokens: (existing.averageTokens * existing.totalRuns + snapshot.tokens) / totalRuns,
        averageMemoryUsage: (existing.averageMemoryUsage * existing.totalRuns + snapshot.memoryUsage) / totalRuns,
        successRate: successfulRuns / totalRuns,
        lastRun: snapshot.timestamp,
        performanceScore: this.calculatePerformanceScore(snapshot),
        trend: this.getPerformanceTrend(snapshot.agentId).trend
      };
      
      this.metrics.set(snapshot.agentId, newMetrics);
    }
  }

  private generateOptimizationSignals(snapshot: PerformanceSnapshot): void {
    const metrics = this.metrics.get(snapshot.agentId);
    if (!metrics) return;

    const signals: OptimizationSignal[] = [];

    // Low performance signal
    if (metrics.performanceScore < 0.3) {
      signals.push({
        agentId: snapshot.agentId,
        signal: 'prune',
        confidence: 0.9,
        reasoning: 'Consistently low performance score',
        suggestedActions: ['Remove from agent registry', 'Investigate root cause', 'Consider replacement']
      });
    }

    // Declining trend signal
    if (metrics.trend === 'declining' && metrics.totalRuns > 5) {
      signals.push({
        agentId: snapshot.agentId,
        signal: 'degrade',
        confidence: 0.7,
        reasoning: 'Performance declining over time',
        suggestedActions: ['Reduce priority', 'Investigate configuration', 'Monitor closely']
      });
    }

    // High performance signal
    if (metrics.performanceScore > 0.8 && metrics.trend === 'improving') {
      signals.push({
        agentId: snapshot.agentId,
        signal: 'improve',
        confidence: 0.8,
        reasoning: 'High performance with improving trend',
        suggestedActions: ['Increase priority', 'Use as primary agent', 'Share configuration']
      });
    }

    this.optimizationSignals.push(...signals);
  }

  private calculatePerformanceScore(snapshot: PerformanceSnapshot): number {
    const confidenceScore = snapshot.confidence;
    const successScore = snapshot.success ? 1 : 0;
    const latencyScore = Math.max(0, 1 - (snapshot.latency / 5000)); // Penalize latency > 5s
    const tokenEfficiency = Math.min(1, snapshot.tokens / 1000); // Reward token usage
    
    return (confidenceScore * 0.4) + (successScore * 0.3) + (latencyScore * 0.2) + (tokenEfficiency * 0.1);
  }

  private calculateSlope(values: number[]): number {
    if (values.length < 2) return 0;
    
    const n = values.length;
    const x = Array.from({ length: n }, (_, i) => i);
    const sumX = x.reduce((sum, val) => sum + val, 0);
    const sumY = values.reduce((sum, val) => sum + val, 0);
    const sumXY = x.reduce((sum, val, i) => sum + val * values[i], 0);
    const sumXX = x.reduce((sum, val) => sum + val * val, 0);
    
    return (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  }

  private calculateTrendConfidence(values: number[]): number {
    if (values.length < 3) return 0;
    
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    
    return Math.min(1, 1 / (1 + variance));
  }

  private rebuildMetrics(): void {
    this.metrics.clear();
    
    for (const snapshot of this.snapshots) {
      this.updateAgentMetrics(snapshot);
    }
  }
}
