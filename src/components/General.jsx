import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePencilAlt, HiOutlineTrash, HiOutlineUserAdd, HiX, HiSearch, HiFilter } from 'react-icons/hi';

export default function General() {
    // 1. O'quvchilar bazasi (5 ta shablon)
    const [students, setStudents] = useState([
        { id: 1, name: "Ali Valiyev", birthday: "2005-05-12", group: "Frontend" },
        { id: 2, name: "Vali Aliyev", birthday: "2006-08-20", group: "Backend" },
        { id: 3, name: "Guli Karimova", birthday: "2007-01-15", group: "Design" },
        { id: 4, name: "Olim Olimov", birthday: "2005-11-30", group: "Frontend" },
        { id: 5, name: "Sarvar Teshayev", birthday: "2006-03-25", group: "SMM" }
    ]);

    // 2. Qidiruv va Filter holatlari
    const [search, setSearch] = useState('');
    const [selectedGroup, setSelectedGroup] = useState('Hammasi');

    // 3. Modal va Forma
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', birthday: '', group: '' });
    const [editId, setEditId] = useState(null);

    // --- MANTIQ (Logic) ---

    // Mavjud guruhlarni ajratib olish (Filter uchun)
    const uniqueGroups = ["Hammasi", ...new Set(students.map(s => s.group))];

    // Qidiruv va Filtrlash natijasi
    const filteredStudents = students.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
        const matchGroup = selectedGroup === "Hammasi" || s.group === selectedGroup;
        return matchSearch && matchGroup;
    });

    // Modalni ochish
    const handleOpenModal = (student = null) => {
        if (student) {
            setFormData({ name: student.name, birthday: student.birthday, group: student.group });
            setEditId(student.id);
        } else {
            setFormData({ name: '', birthday: '', group: '' });
            setEditId(null);
        }
        setIsModalOpen(true);
    };

    // Saqlash
    const handleSave = (e) => {
        e.preventDefault();
        if (editId) {
            // Tahrirlash
            setStudents(students.map(s => s.id === editId ? { ...formData, id: editId } : s));
        } else {
            // Yangi qo'shish (ID unikal bo'lishi uchun Date.now ishlatamiz, lekin jadvalda ko'rinmaydi)
            setStudents([...students, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    // O'chirish
    const handleDelete = (id) => {
        if (window.confirm("O'chirilsinmi?")) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6 font-sans">
            <div className="max-w-5xl mx-auto">
                
                {/* Tepa qism: Sarlavha + Add Button */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">O'quvchilar ro'yxati</h2>
                    <Link to="/" className="text-blue-500 underline text-sm">Bosh sahifa</Link>
                </div>

                {/* SEARCH VA FILTER QISMI (Animatsiya bilan) */}
                <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-6"
                >
                    {/* Qidiruv Inputi */}
                    <div className="flex-1 relative">
                        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Ism bo'yicha qidirish..." 
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Guruh Filtri */}
                    <div className="relative min-w-[200px]">
                        <HiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <select 
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer appearance-none"
                            value={selectedGroup}
                            onChange={(e) => setSelectedGroup(e.target.value)}
                        >
                            {uniqueGroups.map(group => (
                                <option key={group} value={group}>{group}</option>
                            ))}
                        </select>
                    </div>

                    {/* Qo'shish Tugmasi */}
                    <button 
                        onClick={() => handleOpenModal()} 
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold flex items-center justify-center gap-2 transition"
                    >
                        <HiOutlineUserAdd size={20} /> Qo'shish
                    </button>
                </motion.div>

                {/* JADVAL */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100 text-gray-500 uppercase text-xs font-semibold">
                            <tr>
                                <th className="p-4">№</th>
                                <th className="p-4">Ism Familiya</th>
                                <th className="p-4">Tug'ilgan sana</th>
                                <th className="p-4">Guruh</th>
                                <th className="p-4 text-right">Amallar</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filteredStudents.length > 0 ? filteredStudents.map((s, index) => (
                                    <motion.tr 
                                        key={s.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="border-b border-gray-50 hover:bg-blue-50 transition"
                                    >
                                        <td className="p-4 font-bold text-gray-600">{index + 1}</td>
                                        <td className="p-4 font-medium text-gray-800">{s.name}</td>
                                        <td className="p-4 text-gray-500">{s.birthday}</td>
                                        <td className="p-4">
                                            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                                                {s.group}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right flex justify-end gap-2">
                                            <button onClick={() => handleOpenModal(s)} className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition"><HiOutlinePencilAlt size={20}/></button>
                                            <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition"><HiOutlineTrash size={20}/></button>
                                        </td>
                                    </motion.tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-8 text-gray-400">Ma'lumot topilmadi</td>
                                    </tr>
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl relative"
                    >
                        <button onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 text-gray-400 hover:text-black"><HiX size={24}/></button>
                        <h3 className="text-xl font-bold mb-4">{editId ? "Tahrirlash" : "Yangi o'quvchi"}</h3>
                        
                        <form onSubmit={handleSave} className="space-y-4">
                            <input required placeholder="Ism Familiya" className="w-full p-3 bg-gray-50 rounded-xl border outline-none focus:border-blue-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                            <input required type="date" className="w-full p-3 bg-gray-50 rounded-xl border outline-none focus:border-blue-500" value={formData.birthday} onChange={e => setFormData({...formData, birthday: e.target.value})} />
                            <input required placeholder="Guruh nomi" className="w-full p-3 bg-gray-50 rounded-xl border outline-none focus:border-blue-500" value={formData.group} onChange={e => setFormData({...formData, group: e.target.value})} />
                            
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold mt-2">Saqlash</button>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}