'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Application {
    id: number;
    clientName: string;
    country: string;
    visaType: string;
    status: string;
}

interface SummaryData {
    totalDebt: number;
    approvedCount: number;
    pendingCount: number;
    rejectedCount: number;
    totalApplications: number;
}

const SummaryCard = ({ data, loading }: { data: SummaryData | null, loading: boolean }) => {
    if (loading || !data) {
        return <div className="text-center p-4">Özet verileri yükleniyor...</div>;
    }
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-red-500 text-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold">{data.totalDebt}</h2>
                <p>Toplam Borç</p>
            </div>
            <div className="bg-green-500 text-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold">{data.approvedCount}</h2>
                <p>Onaylanan</p>
            </div>
            <div className="bg-yellow-500 text-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold">{data.pendingCount}</h2>
                <p>Beklemede</p>
            </div>
             <div className="bg-gray-500 text-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold">{data.totalApplications}</h2>
                <p>Toplam Başvuru</p>
            </div>
        </div>
    );
};


export default function DashboardPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [summary, setSummary] = useState<SummaryData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // İki API isteğini aynı anda yapalım
                const [appsResponse, summaryResponse] = await Promise.all([
                    axios.get('http://localhost:3001/api/applications'),
                    axios.get('http://localhost:3001/api/finance/summary')
                ]);
                setApplications(appsResponse.data);
                setSummary(summaryResponse.data);
            } catch (err) {
                setError('Veriler yüklenemedi.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Acente Paneli</h1>
            <SummaryCard data={summary} loading={loading} />
            <h2 className="text-xl font-bold mb-4">Vize Başvuruları</h2>
            {loading ? (
                <p>Başvurular yükleniyor...</p>
            ) : (
                <div className="bg-white shadow-md rounded my-6">
                    <table className="min-w-full table-auto">
                        <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                            <tr>
                                <th className="py-3 px-6 text-left">Müşteri Adı</th>
                                <th className="py-3 px-6 text-left">Ülke</th>
                                <th className="py-3 px-6 text-center">Vize Türü</th>
                                <th className="py-3 px-6 text-center">Durum</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-600 text-sm font-light">
                            {applications.length > 0 ? (
                                applications.map((app) => (
                                    <tr key={app.id} className="border-b border-gray-200 hover:bg-gray-100">
                                        <td className="py-3 px-6 text-left whitespace-nowrap">{app.clientName}</td>
                                        <td className="py-3 px-6 text-left">{app.country}</td>
                                        <td className="py-3 px-6 text-center">{app.visaType}</td>
                                        <td className="py-3 px-6 text-center">
                                            <span className="bg-purple-200 text-purple-600 py-1 px-3 rounded-full text-xs">
                                                {app.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center py-3">Henüz başvuru bulunmuyor.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
