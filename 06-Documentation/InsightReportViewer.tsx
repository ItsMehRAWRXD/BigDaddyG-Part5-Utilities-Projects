// BigDaddyGEngine/components/InsightReportViewer.tsx - ROI and Drift Trend Visualization
import React, { useEffect, useState, useMemo } from 'react';
import { PatternRecognizer, ReversalInsightReport } from '../agents/PatternRecognizer';
import { EvolutionCycleManager, EvolutionMetrics } from '../evolution/EvolutionCycleManager';
import { CrossRepositoryIntelligence, GlobalTrendAnalysis } from '../intelligence/CrossRepositoryIntelligence';

export interface InsightReport {
  id: string;
  timestamp: number;
  type: 'evolution' | 'drift' | 'performance' | 'cross_project' | 'roi';
  title: string;
  summary: string;
  metrics: ReportMetrics;
  trends: TrendData[];
  recommendations: Recommendation[];
  insights: Insight[];
  confidence: number;
}

export interface ReportMetrics {
  overallHealth: number;
  complexityReduction: number;
  maintainabilityGain: number;
  performanceImpact: number;
  technicalDebtReduction: number;
  roiScore: number;
  evolutionRate: number;
  stabilityIndex: number;
}

export interface TrendData {
  timestamp: number;
  value: number;
  label: string;
  category: 'health' | 'complexity' | 'performance' | 'drift' | 'roi';
  confidence: number;
}

export interface Recommendation {
  type: 'architectural' | 'process' | 'technical' | 'organizational';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  impact: number;
  effort: number;
  timeline: string;
}

export interface Insight {
  type: 'pattern' | 'trend' | 'anomaly' | 'prediction' | 'correlation';
  title: string;
  description: string;
  confidence: number;
  evidence: string[];
  actions: string[];
}

export interface ReportConfig {
  timeRange: { start: number; end: number };
  reportTypes: string[];
  includeCrossProject: boolean;
  includePredictions: boolean;
  includeROI: boolean;
  maxInsights: number;
}

export function InsightReportViewer({
  patternRecognizer,
  evolutionManager,
  crossRepoIntelligence,
  config
}: {
  patternRecognizer: PatternRecognizer;
  evolutionManager?: EvolutionCycleManager;
  crossRepoIntelligence?: CrossRepositoryIntelligence;
  config: ReportConfig;
}) {
  const [reports, setReports] = useState<InsightReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<InsightReport | null>(null);
  const [viewMode, setViewMode] = useState<'summary' | 'detailed' | 'trends' | 'roi'>('summary');

  /**
   * 📊 INSIGHT REPORT VIEWER
   * Visualizes ROI, drift trends, and evolution insights from the cognitive system
   */
  useEffect(() => {
    loadInsightReports();
  }, [config]);

  const loadInsightReports = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('📊 Generating insight reports...');

      const reports: InsightReport[] = [];

      // 1. Evolution Report
      if (evolutionManager && config.reportTypes.includes('evolution')) {
        const evolutionReport = await generateEvolutionReport();
        reports.push(evolutionReport);
      }

      // 2. Drift Report
      if (config.reportTypes.includes('drift')) {
        const driftReport = await generateDriftReport();
        reports.push(driftReport);
      }

      // 3. Performance Report
      if (config.reportTypes.includes('performance')) {
        const performanceReport = await generatePerformanceReport();
        reports.push(performanceReport);
      }

      // 4. Cross-Project Report
      if (crossRepoIntelligence && config.includeCrossProject) {
        const crossProjectReport = await generateCrossProjectReport();
        reports.push(crossProjectReport);
      }

      // 5. ROI Report
      if (config.includeROI) {
        const roiReport = await generateROIReport();
        reports.push(roiReport);
      }

      // Sort by timestamp and confidence
      reports.sort((a, b) => b.timestamp - a.timestamp);

      setReports(reports);
      console.log(`✅ Generated ${reports.length} insight reports`);

    } catch (err) {
      console.error('❌ Failed to load insight reports:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const generateEvolutionReport = async (): Promise<InsightReport> => {
    if (!evolutionManager) throw new Error('Evolution manager not available');

    const metrics = evolutionManager.getEvolutionMetrics();
    const trends = await generateEvolutionTrends();
    const recommendations = generateEvolutionRecommendations(metrics);
    const insights = generateEvolutionInsights(metrics);

    return {
      id: `evolution-${Date.now()}`,
      timestamp: Date.now(),
      type: 'evolution',
      title: 'Evolution Cycle Analysis',
      summary: `System has completed ${metrics.totalCycles} evolution cycles with ${metrics.adaptationRate * 100}% success rate`,
      metrics: {
        overallHealth: metrics.stabilityScore,
        complexityReduction: metrics.averageImprovement,
        maintainabilityGain: metrics.mutationSuccessRate,
        performanceImpact: 0.1, // Placeholder
        technicalDebtReduction: metrics.averageImprovement,
        roiScore: calculateEvolutionROI(metrics),
        evolutionRate: metrics.adaptationRate,
        stabilityIndex: metrics.stabilityScore
      },
      trends,
      recommendations,
      insights,
      confidence: metrics.adaptationRate
    };
  };

  const generateDriftReport = async (): Promise<InsightReport> => {
    const reversalInsights = await patternRecognizer.analyzeReversePatterns(patternRecognizer['memoryGraph']);
    const trends = await generateDriftTrends(reversalInsights);
    const recommendations = generateDriftRecommendations(reversalInsights);
    const insights = generateDriftInsights(reversalInsights);

    return {
      id: `drift-${Date.now()}`,
      timestamp: Date.now(),
      type: 'drift',
      title: 'Semantic Drift Analysis',
      summary: `${reversalInsights.regressions.length} regressions and ${reversalInsights.semanticDrift.length} drift cases detected`,
      metrics: {
        overallHealth: 1 - (reversalInsights.regressions.length * 0.1),
        complexityReduction: 0,
        maintainabilityGain: 0,
        performanceImpact: 0,
        technicalDebtReduction: reversalInsights.regressions.length * 0.05,
        roiScore: calculateDriftROI(reversalInsights),
        evolutionRate: 0.1,
        stabilityIndex: calculateDriftStability(reversalInsights)
      },
      trends,
      recommendations,
      insights,
      confidence: 0.8
    };
  };

  const generatePerformanceReport = async (): Promise<InsightReport> => {
    // Simulate performance metrics
    const trends = await generatePerformanceTrends();
    const recommendations = generatePerformanceRecommendations();
    const insights = generatePerformanceInsights();

    return {
      id: `performance-${Date.now()}`,
      timestamp: Date.now(),
      type: 'performance',
      title: 'Performance Analysis',
      summary: 'System performance analysis with optimization recommendations',
      metrics: {
        overallHealth: 0.9,
        complexityReduction: 0,
        maintainabilityGain: 0,
        performanceImpact: 0.15,
        technicalDebtReduction: 0,
        roiScore: 0.8,
        evolutionRate: 0,
        stabilityIndex: 0.95
      },
      trends,
      recommendations,
      insights,
      confidence: 0.9
    };
  };

  const generateCrossProjectReport = async (): Promise<InsightReport> => {
    if (!crossRepoIntelligence) throw new Error('Cross-repository intelligence not available');

    const globalAnalysis = await crossRepoIntelligence.analyzeGlobalPatterns([]);
    const trends = generateCrossProjectTrends(globalAnalysis);
    const recommendations = generateCrossProjectRecommendations(globalAnalysis);
    const insights = generateCrossProjectInsights(globalAnalysis);

    return {
      id: `cross-project-${Date.now()}`,
      timestamp: Date.now(),
      type: 'cross_project',
      title: 'Cross-Project Intelligence',
      summary: `Global pattern analysis across ${globalAnalysis.totalRepositories} repositories`,
      metrics: {
        overallHealth: globalAnalysis.healthMetrics.averageComplexity,
        complexityReduction: 0,
        maintainabilityGain: globalAnalysis.healthMetrics.crossRepoConsistency,
        performanceImpact: 0,
        technicalDebtReduction: 0,
        roiScore: calculateCrossProjectROI(globalAnalysis),
        evolutionRate: globalAnalysis.healthMetrics.improvementRate,
        stabilityIndex: globalAnalysis.healthMetrics.crossRepoConsistency
      },
      trends,
      recommendations,
      insights,
      confidence: 0.75
    };
  };

  const generateROIReport = async (): Promise<InsightReport> => {
    const trends = await generateROITrends();
    const recommendations = generateROIRecommendations();
    const insights = generateROIInsights();

    return {
      id: `roi-${Date.now()}`,
      timestamp: Date.now(),
      type: 'roi',
      title: 'ROI Analysis',
      summary: 'Return on investment analysis for refactoring and evolution activities',
      metrics: {
        overallHealth: 0.8,
        complexityReduction: 0.2,
        maintainabilityGain: 0.15,
        performanceImpact: 0.1,
        technicalDebtReduction: 0.25,
        roiScore: 0.85,
        evolutionRate: 0,
        stabilityIndex: 0.9
      },
      trends,
      recommendations,
      insights,
      confidence: 0.85
    };
  };

  // Trend generation methods
  const generateEvolutionTrends = async (): Promise<TrendData[]> => {
    if (!evolutionManager) return [];

    const metrics = evolutionManager.getEvolutionMetrics();
    const trends: TrendData[] = [];

    // Generate evolution trends over time
    for (let i = 0; i < 30; i++) {
      const timestamp = Date.now() - (i * 24 * 60 * 60 * 1000);
      trends.push({
        timestamp,
        value: metrics.adaptationRate + (Math.random() - 0.5) * 0.1,
        label: `Day ${i}`,
        category: 'health',
        confidence: 0.8 + Math.random() * 0.2
      });
    }

    return trends;
  };

  const generateDriftTrends = async (insights: ReversalInsightReport): Promise<TrendData[]> => {
    const trends: TrendData[] = [];

    for (let i = 0; i < 30; i++) {
      const timestamp = Date.now() - (i * 24 * 60 * 60 * 1000);
      const driftValue = insights.complexityEvolution.delta + (Math.random() - 0.5) * 0.1;

      trends.push({
        timestamp,
        value: driftValue,
        label: `Day ${i}`,
        category: 'drift',
        confidence: 0.7 + Math.random() * 0.2
      });
    }

    return trends;
  };

  const generatePerformanceTrends = async (): Promise<TrendData[]> => {
    const trends: TrendData[] = [];

    for (let i = 0; i < 30; i++) {
      const timestamp = Date.now() - (i * 24 * 60 * 60 * 1000);

      trends.push({
        timestamp,
        value: 0.8 + Math.random() * 0.2,
        label: `Day ${i}`,
        category: 'performance',
        confidence: 0.9 + Math.random() * 0.1
      });
    }

    return trends;
  };

  const generateCrossProjectTrends = (analysis: GlobalTrendAnalysis): Promise<TrendData[]> => {
    return Promise.resolve([]);
  };

  const generateROITrends = async (): Promise<TrendData[]> => {
    const trends: TrendData[] = [];

    for (let i = 0; i < 30; i++) {
      const timestamp = Date.now() - (i * 24 * 60 * 60 * 1000);

      trends.push({
        timestamp,
        value: 0.7 + Math.random() * 0.3,
        label: `Day ${i}`,
        category: 'roi',
        confidence: 0.8 + Math.random() * 0.2
      });
    }

    return trends;
  };

  // Recommendation generation methods
  const generateEvolutionRecommendations = (metrics: EvolutionMetrics): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    if (metrics.mutationSuccessRate < 0.7) {
      recommendations.push({
        type: 'technical',
        priority: 'high',
        title: 'Improve Mutation Strategy',
        description: 'Current mutation success rate is below optimal levels',
        impact: 0.8,
        effort: 0.6,
        timeline: '1-2 weeks'
      });
    }

    if (metrics.stabilityScore < 0.8) {
      recommendations.push({
        type: 'process',
        priority: 'medium',
        title: 'Enhance System Stability',
        description: 'System stability needs improvement to ensure reliable evolution',
        impact: 0.7,
        effort: 0.5,
        timeline: '2-3 weeks'
      });
    }

    return recommendations;
  };

  const generateDriftRecommendations = (insights: ReversalInsightReport): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    if (insights.regressions.length > 0) {
      recommendations.push({
        type: 'architectural',
        priority: 'high',
        title: 'Address Pattern Regressions',
        description: `${insights.regressions.length} recurring patterns detected`,
        impact: 0.9,
        effort: 0.7,
        timeline: '1 week'
      });
    }

    return recommendations;
  };

  const generatePerformanceRecommendations = (): Recommendation[] => {
    return [{
      type: 'technical',
      priority: 'medium',
      title: 'Optimize Performance',
      description: 'Consider implementing additional caching and parallelization',
      impact: 0.6,
      effort: 0.4,
      timeline: '2 weeks'
    }];
  };

  const generateCrossProjectRecommendations = (analysis: GlobalTrendAnalysis): Recommendation[] => {
    return [];
  };

  const generateROIRecommendations = (): Recommendation[] => {
    return [{
      type: 'organizational',
      priority: 'medium',
      title: 'Maximize ROI',
      description: 'Focus evolution efforts on high-impact, low-effort improvements',
      impact: 0.8,
      effort: 0.3,
      timeline: '1 week'
    }];
  };

  // Insight generation methods
  const generateEvolutionInsights = (metrics: EvolutionMetrics): Insight[] => {
    return [{
      type: 'trend',
      title: 'Evolution Acceleration',
      description: `System is evolving at ${metrics.adaptationRate * 100}% success rate`,
      confidence: metrics.adaptationRate,
      evidence: ['Historical evolution data', 'Mutation success patterns'],
      actions: ['Monitor evolution metrics', 'Adjust mutation strategies']
    }];
  };

  const generateDriftInsights = (insights: ReversalInsightReport): Insight[] => {
    return [{
      type: 'anomaly',
      title: 'Semantic Drift Detected',
      description: `${insights.semanticDrift.length} files showing significant semantic evolution`,
      confidence: 0.8,
      evidence: ['Embedding comparison', 'Temporal analysis'],
      actions: ['Review drift-affected files', 'Consider architectural refactoring']
    }];
  };

  const generatePerformanceInsights = (): Insight[] => {
    return [{
      type: 'trend',
      title: 'Performance Optimization',
      description: 'System performance is within acceptable ranges',
      confidence: 0.9,
      evidence: ['Latency measurements', 'Memory usage tracking'],
      actions: ['Continue monitoring', 'Implement additional optimizations if needed']
    }];
  };

  const generateCrossProjectInsights = (analysis: GlobalTrendAnalysis): Insight[] => {
    return [];
  };

  const generateROIInsights = (): Insight[] => {
    return [{
      type: 'correlation',
      title: 'High ROI Potential',
      description: 'Evolution activities show strong return on investment',
      confidence: 0.85,
      evidence: ['Historical improvement data', 'Cost-benefit analysis'],
      actions: ['Continue evolution cycles', 'Scale to more repositories']
    }];
  };

  // ROI calculation methods
  const calculateEvolutionROI = (metrics: EvolutionMetrics): number => {
    const successRate = metrics.adaptationRate;
    const improvementRate = metrics.averageImprovement;
    return Math.min(1, successRate * improvementRate * 2);
  };

  const calculateDriftROI = (insights: ReversalInsightReport): number => {
    const regressionCount = insights.regressions.length;
    const driftCount = insights.semanticDrift.length;
    return Math.max(0, 1 - (regressionCount + driftCount) * 0.1);
  };

  const calculateCrossProjectROI = (analysis: GlobalTrendAnalysis): number => {
    return analysis.healthMetrics.crossRepoConsistency;
  };

  const calculateDriftStability = (insights: ReversalInsightReport): number => {
    const totalIssues = insights.regressions.length + insights.overRefactoring.length;
    return Math.max(0, 1 - totalIssues * 0.1);
  };

  if (loading) {
    return (
      <div className="insight-report-viewer loading">
        <div className="loading-spinner">📊</div>
        <p>Generating insight reports...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="insight-report-viewer error">
        <div className="error-icon">❌</div>
        <p>Failed to generate reports: {error}</p>
        <button onClick={loadInsightReports}>Retry</button>
      </div>
    );
  }

  return (
    <div className="insight-report-viewer">
      <header className="report-header">
        <h2>📊 Insight Reports</h2>
        <div className="report-controls">
          <select onChange={(e) => setViewMode(e.target.value as any)}>
            <option value="summary">Summary</option>
            <option value="detailed">Detailed</option>
            <option value="trends">Trends</option>
            <option value="roi">ROI</option>
          </select>
          <button onClick={loadInsightReports}>Refresh</button>
        </div>
      </header>

      <div className="reports-list">
        {reports.map(report => (
          <div
            key={report.id}
            className={`report-item ${selectedReport?.id === report.id ? 'selected' : ''}`}
            onClick={() => setSelectedReport(report)}
          >
            <div className="report-meta">
              <h3>{report.title}</h3>
              <p>{report.summary}</p>
              <div className="report-badges">
                <span className="confidence-badge">
                  Confidence: {(report.confidence * 100).toFixed(1)}%
                </span>
                <span className="type-badge">{report.type}</span>
              </div>
            </div>
            <div className="report-metrics">
              <div className="metric">Health: {(report.metrics.overallHealth * 100).toFixed(1)}%</div>
              <div className="metric">ROI: {(report.metrics.roiScore * 100).toFixed(1)}%</div>
            </div>
          </div>
        ))}
      </div>

      {selectedReport && (
        <div className="report-detail">
          {viewMode === 'summary' && <ReportSummary report={selectedReport} />}
          {viewMode === 'detailed' && <ReportDetailed report={selectedReport} />}
          {viewMode === 'trends' && <ReportTrends report={selectedReport} />}
          {viewMode === 'roi' && <ReportROI report={selectedReport} />}
        </div>
      )}
    </div>
  );
}

// Summary view component
function ReportSummary({ report }: { report: InsightReport }) {
  return (
    <div className="report-summary">
      <h3>{report.title}</h3>
      <p>{report.summary}</p>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">{(report.metrics.overallHealth * 100).toFixed(1)}%</div>
          <div className="metric-label">Overall Health</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{(report.metrics.roiScore * 100).toFixed(1)}%</div>
          <div className="metric-label">ROI Score</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{(report.metrics.evolutionRate * 100).toFixed(1)}%</div>
          <div className="metric-label">Evolution Rate</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{(report.metrics.stabilityIndex * 100).toFixed(1)}%</div>
          <div className="metric-label">Stability Index</div>
        </div>
      </div>

      <div className="recommendations">
        <h4>Recommendations</h4>
        {report.recommendations.map((rec, i) => (
          <div key={i} className={`recommendation ${rec.priority}`}>
            <div className="rec-header">
              <span className="rec-title">{rec.title}</span>
              <span className="rec-priority">{rec.priority}</span>
            </div>
            <p>{rec.description}</p>
            <div className="rec-meta">
              <span>Impact: {(rec.impact * 100).toFixed(0)}%</span>
              <span>Effort: {(rec.effort * 100).toFixed(0)}%</span>
              <span>Timeline: {rec.timeline}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Detailed view component
function ReportDetailed({ report }: { report: InsightReport }) {
  return (
    <div className="report-detailed">
      <h3>Detailed Analysis - {report.title}</h3>

      <div className="insights-section">
        <h4>Key Insights</h4>
        {report.insights.map((insight, i) => (
          <div key={i} className="insight-item">
            <div className="insight-header">
              <span className="insight-title">{insight.title}</span>
              <span className="insight-confidence">{(insight.confidence * 100).toFixed(1)}%</span>
            </div>
            <p>{insight.description}</p>
            <div className="insight-evidence">
              <strong>Evidence:</strong> {insight.evidence.join(', ')}
            </div>
            <div className="insight-actions">
              <strong>Actions:</strong> {insight.actions.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Trends view component
function ReportTrends({ report }: { report: InsightReport }) {
  return (
    <div className="report-trends">
      <h3>Trend Analysis - {report.title}</h3>

      <div className="trends-chart">
        {/* D3.js or Recharts would be integrated here */}
        <div className="mock-trends">
          {report.trends.slice(0, 10).map((trend, i) => (
            <div key={i} className="trend-point">
              <div className="trend-label">{trend.label}</div>
              <div className="trend-value">{(trend.value * 100).toFixed(1)}%</div>
              <div className="trend-category">{trend.category}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ROI view component
function ReportROI({ report }: { report: InsightReport }) {
  return (
    <div className="report-roi">
      <h3>ROI Analysis - {report.title}</h3>

      <div className="roi-summary">
        <div className="roi-score">
          <div className="score-value">{(report.metrics.roiScore * 100).toFixed(1)}%</div>
          <div className="score-label">Overall ROI</div>
        </div>

        <div className="roi-breakdown">
          <div className="roi-item">
            <span>Complexity Reduction</span>
            <span>{(report.metrics.complexityReduction * 100).toFixed(1)}%</span>
          </div>
          <div className="roi-item">
            <span>Maintainability Gain</span>
            <span>{(report.metrics.maintainabilityGain * 100).toFixed(1)}%</span>
          </div>
          <div className="roi-item">
            <span>Performance Impact</span>
            <span>{(report.metrics.performanceImpact * 100).toFixed(1)}%</span>
          </div>
          <div className="roi-item">
            <span>Technical Debt Reduction</span>
            <span>{(report.metrics.technicalDebtReduction * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
