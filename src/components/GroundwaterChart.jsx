import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const GroundwaterChart = () => {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
                display: false,
            },
            title: {
                display: true,
                text: 'Punjab Groundwater Status: Extraction vs Recharge vs Extractable',
                font: {
                    size: 16,
                    weight: 'bold'
                },
                color: '#2d3748'
            },
            tooltip: {
                callbacks: {
                    afterLabel: function(context) {
                        const value = context.parsed.y;
                        if (context.label === 'Extraction') {
                            const recharge = 18.84;
                            const extractable = 16.98;
                            const overRecharge = ((value - recharge) / recharge * 100).toFixed(1);
                            const overExtractable = ((value - extractable) / extractable * 100).toFixed(1);
                            return [
                                `${overRecharge}% above recharge rate`,
                                `${overExtractable}% above extractable limit`
                            ];
                        }
                        return null;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Billion Cubic Metres (BCM)',
                    font: {
                        weight: 'bold'
                    }
                },
                grid: {
                    color: '#e2e8f0',
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Categories',
                    font: {
                        weight: 'bold'
                    }
                },
                grid: {
                    display: false,
                }
            }
        },
        backgroundColor: [
            '#48bb78', // Green for Recharge (good)
            '#ed8936', // Orange for Extractable (caution)
            '#f56565'  // Red for Extraction (critical)
        ]
    };

    const data = {
        labels: ['Recharge', 'Extractable', 'Extraction'],
        datasets: [
            {
                label: 'BCM',
                data: [18.84, 16.98, 27.80],
                backgroundColor: [
                    '#48bb78', // Green for Recharge
                    '#ed8936', // Orange for Extractable
                    '#f56565'  // Red for Extraction
                ],
                borderColor: [
                    '#38a169',
                    '#dd6b20',
                    '#e53e3e'
                ],
                borderWidth: 2,
                borderRadius: 4,
                borderSkipped: false,
            }
        ]
    };

    return (
        <div className="groundwater-chart-container" style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            margin: '10px 0'
        }}>
            <Bar options={options} data={data} />
            <div style={{ 
                marginTop: '15px', 
                padding: '12px', 
                backgroundColor: '#fed7d7', 
                border: '1px solid #feb2b2',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500'
            }}>
                <strong>⚠️ Critical Alert:</strong> Extraction (27.80 BCM) is overshooting both recharge (18.84 BCM) and extractable levels (16.98 BCM).
                <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                    <li>Extraction is <strong>47.5%</strong> higher than recharge rate</li>
                    <li>Extraction is <strong>63.7%</strong> higher than extractable limit</li>
                    <li>This indicates severe groundwater depletion</li>
                </ul>
            </div>
        </div>
    );
};

export default GroundwaterChart;