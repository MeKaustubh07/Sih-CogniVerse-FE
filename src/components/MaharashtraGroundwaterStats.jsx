import React from 'react';

const MaharashtraGroundwaterStats = () => {
    const statisticalData = [
        {
            metric: "Total Annual Groundwater Recharge",
            value: "32.76 BCM",
            source: "CGWB / State report (IN-GRES compendium)"
        },
        {
            metric: "Annual Extractable Groundwater Resource",
            value: "30.95 BCM",
            source: "CGWB / IN-GRES"
        },
        {
            metric: "Total Annual Groundwater Extraction (all uses)",
            value: "16.66 BCM (reported)",
            source: "CGWB / State compilation (NCDGWR summary / GSDA)"
        },
        {
            metric: "Stage of Groundwater Extraction (Extraction ÷ Extractable ×100)",
            value: "≈ 53.8% (16.66 / 30.95 × 100)",
            source: "Calculated from CGWB data"
        },
        {
            metric: "Assessment units (talukas) assessed",
            value: "353 talukas (state level breakdown)",
            source: "CGWB Assessment"
        }
    ];

    const categorizationData = [
        { category: "Over-exploited", count: "9", percentage: "(2.55%)" },
        { category: "Critical", count: "9", percentage: "(2.55%)" },
        { category: "Semi-critical", count: "57", percentage: "(16.15%)" },
        { category: "Safe", count: "277", percentage: "(78.47%)" },
        { category: "Saline", count: "1", percentage: "(0.28%)" }
    ];

    const getCategoryColor = (category) => {
        switch(category) {
            case 'Over-exploited': return '#dc2626'; // Red
            case 'Critical': return '#ea580c';       // Orange-red
            case 'Semi-critical': return '#d97706';  // Orange
            case 'Safe': return '#059669';           // Green
            case 'Saline': return '#7c3aed';         // Purple
            default: return '#4a5568';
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
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>
                    Maharashtra — Groundwater Status (Statistical Summary)
                </h3>
                <p style={{ 
                    fontSize: '12px', 
                    color: '#718096',
                    backgroundColor: '#f7fafc',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                }}>
                    Dataset: National Compilation / State assessment (CGWB & State Nodal Agency, 2022–2023 / NCDGWR 2023–2024)
                    <br />
                    Sources: CGWB state report and IN-GRES
                </p>
            </div>

            {/* Main Statistics Table */}
            <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '16px' }}>
                    Key Statistics (State Level)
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
                                <th style={{ 
                                    padding: '12px 10px', 
                                    textAlign: 'left', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748',
                                    minWidth: '300px'
                                }}>
                                    Metric
                                </th>
                                <th style={{ 
                                    padding: '12px 10px', 
                                    textAlign: 'center', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748',
                                    minWidth: '200px'
                                }}>
                                    Value (BCM) / Count
                                </th>
                                <th style={{ 
                                    padding: '12px 10px', 
                                    textAlign: 'center', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748',
                                    minWidth: '250px'
                                }}>
                                    Source
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {statisticalData.map((row, index) => (
                                <tr key={index} style={{ 
                                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa',
                                    borderBottom: '1px solid #e2e8f0'
                                }}>
                                    <td style={{ 
                                        padding: '12px 10px', 
                                        fontWeight: '500',
                                        color: '#2d3748'
                                    }}>
                                        {row.metric}
                                    </td>
                                    <td style={{ 
                                        padding: '12px 10px', 
                                        textAlign: 'center',
                                        fontWeight: '500',
                                        color: '#4a5568'
                                    }}>
                                        {row.value}
                                    </td>
                                    <td style={{ 
                                        padding: '12px 10px', 
                                        textAlign: 'center',
                                        fontSize: '13px',
                                        color: '#718096'
                                    }}>
                                        {row.source}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Categorization Table */}
            <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '16px' }}>
                    Categorisation of Talukas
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
                                <th style={{ 
                                    padding: '12px 15px', 
                                    textAlign: 'left', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748'
                                }}>
                                    Category
                                </th>
                                <th style={{ 
                                    padding: '12px 15px', 
                                    textAlign: 'center', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748'
                                }}>
                                    Count
                                </th>
                                <th style={{ 
                                    padding: '12px 15px', 
                                    textAlign: 'center', 
                                    borderBottom: '2px solid #e2e8f0',
                                    fontWeight: 'bold',
                                    color: '#2d3748'
                                }}>
                                    Percentage
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {categorizationData.map((row, index) => (
                                <tr key={index} style={{ 
                                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa',
                                    borderBottom: '1px solid #e2e8f0'
                                }}>
                                    <td style={{ 
                                        padding: '12px 15px', 
                                        fontWeight: '600',
                                        color: getCategoryColor(row.category)
                                    }}>
                                        {row.category}
                                    </td>
                                    <td style={{ 
                                        padding: '12px 15px', 
                                        textAlign: 'center',
                                        fontWeight: '500',
                                        color: '#4a5568'
                                    }}>
                                        {row.count}
                                    </td>
                                    <td style={{ 
                                        padding: '12px 15px', 
                                        textAlign: 'center',
                                        fontWeight: '500',
                                        color: '#718096'
                                    }}>
                                        {row.percentage}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Interpretation */}
            <div style={{
                padding: '15px',
                backgroundColor: '#f0fff4',
                border: '1px solid #9ae6b4',
                borderRadius: '8px'
            }}>
                <h4 style={{ color: '#2d5016', marginBottom: '12px', fontSize: '16px' }}>
                    📊 Short Interpretation (Slide Summary):
                </h4>
                <div style={{ lineHeight: '1.7', color: '#2d5016' }}>
                    <p style={{ marginBottom: '10px' }}>
                        <strong>Overall Status:</strong> Maharashtra's extraction (16.66 BCM) is well below its extractable resource (30.95 BCM), 
                        giving a stage of extraction ≈ 54%, i.e., state-level abstraction is currently within the sustainable limit — though localized stress exists.
                    </p>
                    <p>
                        <strong>Localized Concern:</strong> A small number of talukas (~2.6%) are classified as over-exploited/critical, 
                        and ~16% are semi-critical — management should target these hotspots.
                    </p>
                </div>
            </div>

            {/* Source Attribution */}
            <div style={{ 
                marginTop: '15px', 
                padding: '10px', 
                backgroundColor: '#f7fafc', 
                borderRadius: '6px',
                fontSize: '12px',
                color: '#718096',
                textAlign: 'center'
            }}>
                <strong>Primary Sources:</strong> Central Ground Water Board (CGWB), IN-GRES, Waterlabindia, NCDGWR
            </div>
        </div>
    );
};

export default MaharashtraGroundwaterStats;