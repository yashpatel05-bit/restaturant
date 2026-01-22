"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Plus, Trash2, Edit2, Package, Image as ImageIcon, IndianRupee, Search, Filter } from 'lucide-react';
import Modal from '@/components/Modal';
import Pagination from '@/components/Pagination';

interface Category {
    id: number;
    name: string;
}

interface DishImage {
    id: number;
    image_path: string;
}

interface Dish {
    id: number;
    name: string;
    description: string;
    price: string;
    category_id: number;
    category: Category;
    images: DishImage[];
}

export default function DishesPage() {
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    // Modal & Form states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [images, setImages] = useState<FileList | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    // Search, Filter and Pagination states
    const [fetching, setFetching] = useState(true);
    const [search, setSearch] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchDishes();
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search, filterCategory, currentPage]);

    const fetchDishes = async () => {
        try {
            setFetching(true);
            const response = await api.get('/dishes', {
                params: {
                    page: currentPage,
                    search: search,
                    category_id: filterCategory,
                    per_page: 10
                }
            });
            setDishes(response.data.data);
            setLastPage(response.data.last_page);
            setTotal(response.data.total);
            setCurrentPage(response.data.current_page);
        } catch (err) {
            console.error('Failed to fetch dishes');
        } finally {
            setFetching(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories', { params: { per_page: 100 } });
            setCategories(response.data.data);
        } catch (err) {
            console.error('Failed to fetch categories');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('category_id', categoryId);

        if (images) {
            for (let i = 0; i < images.length; i++) {
                formData.append('images[]', images[i]);
            }
        }

        try {
            if (editingId) {
                formData.append('_method', 'PUT');
                await api.post(`/dishes/${editingId}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/dishes', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            closeModal();
            fetchDishes();
        } catch (err) {
            console.error('Operation failed', err);
        } finally {
            setLoading(false);
        }
    };

    const openModal = (dish: Dish | null = null) => {
        if (dish) {
            setEditingId(dish.id);
            setName(dish.name);
            setDescription(dish.description ?? '');
            setPrice(dish.price);
            setCategoryId(dish.category_id.toString());
        } else {
            resetForm();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        resetForm();
    };

    const resetForm = () => {
        setName('');
        setDescription('');
        setPrice('');
        setCategoryId('');
        setImages(null);
        setEditingId(null);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try {
            await api.delete(`/dishes/${id}`);
            fetchDishes();
        } catch (err) {
            console.error('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Dish Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage {total} menu items in your restaurant.</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-2xl transition-all shadow-lg shadow-blue-200 dark:shadow-none"
                >
                    <Plus size={20} />
                    <span>Create New Dish</span>
                </button>
            </div>

            {/* Toolbar */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                        placeholder="Search dishes by name or description..."
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter className="text-slate-400 ml-2" size={20} />
                    <select
                        value={filterCategory}
                        onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}
                        className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white font-medium min-w-[200px]"
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Dish Information</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Category</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Price</th>
                                <th className="px-8 py-5 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {fetching ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="px-8 py-6"><div className="h-10 w-64 bg-slate-100 dark:bg-slate-800 rounded-lg"></div></td>
                                        <td className="px-8 py-6"><div className="h-6 w-24 bg-slate-100 dark:bg-slate-800 rounded-lg"></div></td>
                                        <td className="px-8 py-6"><div className="h-6 w-16 bg-slate-100 dark:bg-slate-800 rounded-lg"></div></td>
                                        <td className="px-8 py-6 flex justify-end gap-2"><div className="h-10 w-24 bg-slate-100 dark:bg-slate-800 rounded-lg"></div></td>
                                    </tr>
                                ))
                            ) : dishes.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-8 py-20 text-center text-slate-400 font-medium">No dishes found matching your criteria.</td>
                                </tr>
                            ) : (
                                dishes.map((dish) => (
                                    <tr key={dish.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="flex -space-x-4 overflow-hidden py-1">
                                                    {dish.images.slice(0, 3).map((img, i) => (
                                                        <div key={img.id} className="h-14 w-14 rounded-2xl border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 overflow-hidden shadow-sm">
                                                            <img
                                                                src={`http://localhost:8000/storage/${img.image_path}`}
                                                                alt=""
                                                                className="h-full w-full object-cover"
                                                            />
                                                        </div>
                                                    ))}
                                                    {dish.images.length > 3 && (
                                                        <div className="h-14 w-14 rounded-2xl border-4 border-white dark:border-slate-900 bg-slate-800 flex items-center justify-center text-xs text-white font-bold shadow-sm">
                                                            +{dish.images.length - 3}
                                                        </div>
                                                    )}
                                                    {dish.images.length === 0 && (
                                                        <div className="h-14 w-14 rounded-2xl border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center shadow-sm">
                                                            <ImageIcon className="text-slate-300 dark:text-slate-600" size={24} />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <span className="font-bold text-slate-700 dark:text-slate-200 block text-lg leading-tight">{dish.name}</span>
                                                    <span className="text-sm text-slate-400 line-clamp-1 max-w-[250px] mt-1">{dish.description}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 px-3 py-1.5 rounded-xl border border-blue-100 dark:border-blue-900/30">
                                                {dish.category?.name}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="font-bold text-slate-800 dark:text-white text-lg">₹{dish.price}</span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <button
                                                    onClick={() => openModal(dish)}
                                                    className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
                                                >
                                                    <Edit2 size={20} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(dish.id)}
                                                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Pagination
                currentPage={currentPage}
                lastPage={lastPage}
                onPageChange={setCurrentPage}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingId ? 'Edit Dish' : 'Create New Dish'}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Dish Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                placeholder="Butter Chicken"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Price (₹)</label>
                            <div className="relative">
                                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="number"
                                    step="0.01"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="299"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Category</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-700 dark:text-white"
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all min-h-[120px]"
                            placeholder="Description of the spices and ingredients..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Images (Can select multiple)</label>
                        <div className="relative group cursor-pointer">
                            <input
                                type="file"
                                multiple
                                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                onChange={(e) => setImages(e.target.files)}
                            />
                            <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl p-8 bg-slate-50 dark:bg-slate-800 group-hover:border-blue-400 transition-colors">
                                <ImageIcon className="text-slate-400 mb-2" size={32} />
                                <span className="text-sm font-medium text-slate-500">
                                    {images ? `${images.length} files selected` : "Drag and drop or click to upload"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all font-bold"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-6 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-all disabled:opacity-50 font-bold"
                        >
                            {loading ? 'Processing...' : (editingId ? 'Update Dish' : 'Create Dish')}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
