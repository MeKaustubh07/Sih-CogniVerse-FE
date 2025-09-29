import React from 'react';

const GroundwaterComparison = () => {
    const comparisonData = [
        {
            metric: "Annual Groundwater Recharge",
            value2017: "~ 23.93 BCM",
            value2022: "~ 18.94 BCM",
            sources2017: ["MDPI", "The Indian Express"],
            sources2022: ["Abhipedia", "The Indian Express"],
            trend: "decrease"
        },
        {
            metric: "Annual Extractable Groundwater Resource",
            value2017: "~ 21.58 BCM",
            value2022: "~ 17.07 BCM",
            sources2017: ["MDPI", "The Indian Express"],
            sources2022: ["The Indian Express", "Abhipedia"],
            trend: "decrease"
        },
        {
            metric: "Current Annual Groundwater Extraction (for all uses)",
            value2017: "~ 35.78 BCM",
            value2022: "~ 28.02 BCM",
            sources2017: ["MDPI", "The Indian Express"],
            sources2022: ["The Indian Express"],
            trend: "decrease"
        },
        {
            metric: "Stage of Groundwater Extraction (Extraction ÷ Extractable × 100)",
            value2017: "~ 166%",
            value2022: "~ 165.99% (≈ 166%)",
            sources2017: ["MDPI", "The Indian Express"],
            sources2022: ["Abhipedia"],
            trend: "stable"
        },
        {
            metric: "Number / Proportion of Over-Exploited Blocks / Assessment Units",
            value2017: "109 blocks (out of 138 assessed units)",
            value2022: "117 blocks (out of 153)",
            sources2017: ["The Tribune", "MDPI"],
            sources2022: ["Government Reports"],
            trend: "increase"
        }
    ];



    return (
        <div style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            margin: '10px 0'
        }}>
            <h3 style={{marginBottom: '20px', color: '#2d3748', textAlign: 'center'}}>
                Groundwater Status Comparison: 2017 vs 2022 (Punjab)
            </h3>
            
            <div style={{ overflowX: 'auto' }}>
                <table style={{ 
                    width: '100%', 
                    borderCollapse: 'collapse',
                    fontSize: '14px',
                    backgroundColor: 'white'
                }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f7fafc' }}>
                            <th style={{ 
                                padding: '15px 10px', 
                                textAlign: 'left', 
                                borderBottom: '2px solid #e2e8f0',
                                fontWeight: 'bold',
                                color: '#2d3748',
                                minWidth: '250px'
                            }}>
                                Metric
                            </th>
                            <th style={{ 
                                padding: '15px 10px', 
                                textAlign: 'center', 
                                borderBottom: '2px solid #e2e8f0',
                                fontWeight: 'bold',
                                color: '#2d3748',
                                minWidth: '200px'
                            }}>
                                2017
                            </th>
                            <th style={{ 
                                padding: '15px 10px', 
                                textAlign: 'center', 
                                borderBottom: '2px solid #e2e8f0',
                                fontWeight: 'bold',
                                color: '#2d3748',
                                minWidth: '200px'
                            }}>
                                2022
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {comparisonData.map((row, index) => (
                            <tr key={index} style={{ 
                                backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa',
                                borderBottom: '1px solid #e2e8f0'
                            }}>
                                <td style={{ 
                                    padding: '15px 10px', 
                                    fontWeight: '500',
                                    color: '#2d3748'
                                }}>
                                    {row.metric}
                                </td>
                                <td style={{ 
                                    padding: '15px 10px', 
                                    textAlign: 'center',
                                    color: '#4a5568'
                                }}>
                                    <div style={{ marginBottom: '5px', fontWeight: '500' }}>
                                        {row.value2017}
                                    </div>
                                    <div style={{ fontSize: '11px', color: '#718096' }}>
                                        Sources: {row.sources2017.map((source, i) => (
                                            <span key={i} style={{ 
                                                backgroundColor: '#e2e8f0', 
                                                padding: '2px 6px', 
                                                borderRadius: '4px',
                                                marginRight: '4px',
                                                display: 'inline-block'
                                            }}>
                                                {source}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td style={{ 
                                    padding: '15px 10px', 
                                    textAlign: 'center',
                                    color: '#4a5568'
                                }}>
                                    <div style={{ marginBottom: '5px', fontWeight: '500' }}>
                                        {row.value2022}
                                    </div>
                                    <div style={{ fontSize: '11px', color: '#718096' }}>
                                        Sources: {row.sources2022.map((source, i) => (
                                            <span key={i} style={{ 
                                                backgroundColor: '#e2e8f0', 
                                                padding: '2px 6px', 
                                                borderRadius: '4px',
                                                marginRight: '4px',
                                                display: 'inline-block'
                                            }}>
                                                {source}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#fed7d7',
                border: '1px solid #feb2b2',
                borderRadius: '8px'
            }}>
                <h4 style={{ color: '#c53030', marginBottom: '10px' }}>
                    ⚠️ Key Observations (2017-2022):
                </h4>
                <ul style={{ marginLeft: '20px', lineHeight: '1.6', color: '#742a2a' }}>
                    <li><strong>Groundwater Recharge decreased by 20.8%</strong> (23.93 → 18.94 BCM)</li>
                    <li><strong>Extractable Resource decreased by 20.9%</strong> (21.58 → 17.07 BCM)</li>
                    <li><strong>Actual Extraction decreased by 21.7%</strong> (35.78 → 28.02 BCM)</li>
                    <li><strong>Over-exploitation rate remains critical at ~166%</strong></li>
                    <li><strong>Over-exploited blocks increased from 109 to 117</strong> despite reduced extraction</li>
                </ul>
                <p style={{ marginTop: '10px', fontWeight: '600' }}>
                    Despite reduction in extraction, the situation remains critical with persistent over-exploitation.
                </p>
            </div>
        </div>
    );
};

export default GroundwaterComparison;