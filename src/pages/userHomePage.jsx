import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL, getDateString } from "@/constants/constants";
import { Spinner } from "@/components/ui/spinner";
import { useUser } from "@/context/UserContext";

const UserHomePage = () => {
    const [forms, setForms] = useState([]);
    const [formCounts, setFormCounts] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { user } = useUser();
    const userId = user.user_id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch forms first
                const formsResponse = await fetch(`${API_BASE_URL}/form/${userId}/all/`);
                if (!formsResponse.ok) throw new Error('Failed to fetch forms');
                const formsData = await formsResponse.json();
                
                // Then fetch counts
                const countsResponse = await fetch(`${API_BASE_URL}/response/count/`);
                if (!countsResponse.ok) throw new Error('Failed to fetch response counts');
                const countsData = await countsResponse.json();

                // Process counts into a map
                const countsMap = {};
                if (Array.isArray(countsData)) {
                    countsData.forEach(item => {
                        if (item?.form_id !== undefined) {
                            countsMap[item.form_id] = item.count || 0;
                        }
                    });
                }

                setForms(Array.isArray(formsData) ? formsData : []);
                setFormCounts(countsMap);
            } catch (err) {
                console.error("Error:", err);
                setForms([]);
                setFormCounts({});
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleCreateNewForm = async () => {
        try {
            const resp = await fetch(`${API_BASE_URL}/form/create/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: "Untitled Form", description: "Form Description" }),
            });
            if (!resp.ok) throw new Error("Failed to create form");
            const data = await resp.json();
            navigate(`/${data.id}`);
        } catch (err) {
            console.error("Error creating new form:", err);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50">
                <Spinner />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-8 py-5 flex justify-between items-center sticky top-0 z-10 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Dashboard</h1>
                <button
                    onClick={handleCreateNewForm}
                    className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                    <span className="text-xl leading-none">+</span> Create New Form
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-8 py-10">
                <h2 className="text-2xl">Hi {user.username}</h2>
                {forms.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-center animate-fade-in">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-3xl">📝</div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">No forms yet</h2>
                        <p className="text-gray-500 mb-6 max-w-sm">Start collecting data by creating your first form. It only takes a few seconds.</p>
                        <button
                            onClick={handleCreateNewForm}
                            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:shadow-brand-500/30 transition-all"
                        >
                            Create form
                        </button>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-700 mb-6">Recent Forms</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {forms.map(form => (
                                <div
                                    key={form.id}
                                    onClick={() => navigate(`/${form.id}`)}
                                    className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-200 transition-all cursor-pointer overflow-hidden relative"
                                >
                                    <div className="h-32 bg-gradient-to-br from-brand-50 to-white flex items-center justify-center relative p-4">
                                        {/* Simple Icon Representation of a Form */}
                                        <div className="w-16 h-20 bg-white border border-gray-200 rounded shadow-sm flex flex-col p-2 gap-1.5 opacity-80 group-hover:scale-105 transition-transform duration-300">
                                            <div className="h-1.5 w-full bg-gray-200 rounded-full"></div>
                                            <div className="h-1.5 w-3/4 bg-gray-200 rounded-full"></div>
                                            <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1"></div>
                                            <div className="h-1.5 w-1/2 bg-gray-200 rounded-full"></div>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-gray-900 truncate mb-1 group-hover:text-brand-700 transition-colors">{form.title}</h3>
                                        <div className="flex justify-between items-center mt-4 text-xs text-gray-500 font-medium">
                                            <div className="flex items-center gap-1.5">
                                                <span className={`w-2 h-2 rounded-full ${formCounts[form.id] > 0 ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                                                {formCounts[form.id] || 0} Responses
                                            </div>
                                            <span>{getDateString(form.created_at)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserHomePage;
