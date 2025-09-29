import React from 'react';
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const MaharashtraGujaratComparison = () => {
    // Data for Maharashtra vs Gujarat comparison
    const maharashtraData = {
        safe: { count: 278, percentage: 78.8 },
        semiCritical: { count: 57, percentage: 16.1 },
        critical: { count: 9, percentage: 2.6 },
        overExploited: { count: 9, percentage: 2.6 },
        total: 353
    };

    const gujaratData = {
        safe: { count: 202, percentage: 80.2 },
        semiCritical: { count: 20, percentage: 7.9 },
        critical: { count: 7, percentage: 2.8 },
        overExploited: { count: 23, percentage: 9.1 },
        total: 252
    };

    // Colors for categories
    const categoryColors = {
        safe: '#10b981',           // Green
        semiCritical: '#f59e0b',   // Amber
        critical: '#ef4444',       // Red
        overExploited: '#dc2626'   // Dark Red
    };



    // Pie Chart for Maharashtra
    const maharashtraPieData = {
        labels: ['Safe', 'Semi-Critical', 'Critical', 'Over-Exploited'],
        datasets: [{
            data: [
                maharashtraData.safe.percentage,
                maharashtraData.semiCritical.percentage,
                maharashtraData.critical.percentage,
                maharashtraData.overExploited.percentage
            ],
            backgroundColor: [
                categoryColors.safe,
                categoryColors.semiCritical,
                categoryColors.critical,
                categoryColors.overExploited
            ],
            borderWidth: 2,
            borderColor: '#ffffff'
        }]
    };

    // Pie Chart for Gujarat
    const gujaratPieData = {
        labels: ['Safe', 'Semi-Critical', 'Critical', 'Over-Exploited'],
        datasets: [{
            data: [
                gujaratData.safe.percentage,
                gujaratData.semiCritical.percentage,
                gujaratData.critical.percentage,
                gujaratData.overExploited.percentage
            ],
            backgroundColor: [
                categoryColors.safe,
                categoryColors.semiCritical,
                categoryColors.critical,
                categoryColors.overExploited
            ],
            borderWidth: 2,
            borderColor: '#ffffff'
        }]
    };

    const pieOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `${context.label}: ${context.parsed}% (${context.label === 'Safe' ? 
                            (context.datasetIndex === 0 ? maharashtraData.safe.count : gujaratData.safe.count) :
                            context.label === 'Semi-Critical' ? 
                            (context.datasetIndex === 0 ? maharashtraData.semiCritical.count : gujaratData.semiCritical.count) :
                            context.label === 'Critical' ? 
                            (context.datasetIndex === 0 ? maharashtraData.critical.count : gujaratData.critical.count) :
                            (context.datasetIndex === 0 ? maharashtraData.overExploited.count : gujaratData.overExploited.count)
                        } units)`;
                    }
                }
            }
        }
    };

    return (
        <div style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            margin: '10px 0'
        }}>
            {/* Header */}
            <div style={{ marginBottom: '25px', textAlign: 'center' }}>
                <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>
                    Groundwater Assessment Comparison: Maharashtra vs Gujarat
                </h3>
                <p style={{ 
                    fontSize: '13px', 
                    color: '#718096',
                    backgroundColor: '#f7fafc',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                }}>
                    Sources: CGWB State Assessment Summary (Maharashtra 2023, Gujarat 2022) | IN-GRES Dashboard
                </p>
            </div>

            {/* Side by Side Pie Charts */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '20px', 
                marginBottom: '25px'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '16px' }}>
                        Maharashtra (353 units)
                    </h4>
                    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
                        <Doughnut data={maharashtraPieData} options={pieOptions} />
                    </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '16px' }}>
                        Gujarat (252 units)
                    </h4>
                    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
                        <Doughnut data={gujaratPieData} options={pieOptions} />
                    </div>
                </div>
            </div>

            {/* Statistical Summary Table */}
            <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '16px' }}>
                    Statistical Summary
                </h4>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ 
                        width: '100%', 
                        borderCollapse: 'collapse',
                        fontSize: '14px',
                        backgroundColor: 'white'
                    }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f7fafc' }}>
                                <th style={{ padding: '12px 10px', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: 'bold', color: '#2d3748' }}>Category</th>
                                <th style={{ padding: '12px 10px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontWeight: 'bold', color: '#2d3748' }}>Maharashtra</th>
                                <th style={{ padding: '12px 10px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontWeight: 'bold', color: '#2d3748' }}>Gujarat</th>
                                <th style={{ padding: '12px 10px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontWeight: 'bold', color: '#2d3748' }}>Difference</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{ backgroundColor: '#ffffff' }}>
                                <td style={{ padding: '12px 10px', fontWeight: '600', color: categoryColors.safe }}>Safe</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>278 (78.8%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>202 (80.2%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center', color: '#059669' }}>Gujarat +1.4%</td>
                            </tr>
                            <tr style={{ backgroundColor: '#f8f9fa' }}>
                                <td style={{ padding: '12px 10px', fontWeight: '600', color: categoryColors.semiCritical }}>Semi-Critical</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>57 (16.1%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>20 (7.9%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center', color: '#dc2626' }}>Maharashtra +8.2%</td>
                            </tr>
                            <tr style={{ backgroundColor: '#ffffff' }}>
                                <td style={{ padding: '12px 10px', fontWeight: '600', color: categoryColors.critical }}>Critical</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>9 (2.6%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>7 (2.8%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center', color: '#718096' }}>Similar (~0.2%)</td>
                            </tr>
                            <tr style={{ backgroundColor: '#f8f9fa' }}>
                                <td style={{ padding: '12px 10px', fontWeight: '600', color: categoryColors.overExploited }}>Over-Exploited</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>9 (2.6%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center' }}>23 (9.1%)</td>
                                <td style={{ padding: '12px 10px', textAlign: 'center', color: '#dc2626' }}>Gujarat +6.5%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Key Insights */}
            <div style={{
                padding: '15px',
                backgroundColor: '#f0f9ff',
                border: '1px solid #7dd3fc',
                borderRadius: '8px'
            }}>
                <h4 style={{ color: '#0c4a6e', marginBottom: '10px', fontSize: '16px' }}>
                    🔍 Key Insights:
                </h4>
                <ul style={{ marginLeft: '20px', lineHeight: '1.6', color: '#0c4a6e' }}>
                    <li><strong>Gujarat has higher over-exploitation:</strong> 9.1% vs Maharashtra's 2.6%</li>
                    <li><strong>Maharashtra has more semi-critical areas:</strong> 16.1% vs Gujarat's 7.9%</li>
                    <li><strong>Both states have similar critical levels:</strong> ~2.6-2.8%</li>
                    <li><strong>Gujarat slightly better in safe category:</strong> 80.2% vs Maharashtra's 78.8%</li>
                    <li><strong>Total assessment units:</strong> Maharashtra (353) vs Gujarat (252)</li>
                </ul>
            </div>
        </div>
    );
};

export default MaharashtraGujaratComparison;