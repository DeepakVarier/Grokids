
import React, { useState, useRef } from 'react';
import { Book } from '../types';
import { CATEGORIES, AGE_GROUPS } from '../constants';
import { generateBookDescription } from '../services/geminiService';

interface AdminDashboardProps {
  books: Book[];
  onAdd: (book: Book) => void;
  onUpdate: (book: Book) => void;
  onDelete: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ books, onAdd, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Book>>({
    title: '',
    author: '',
    description: '',
    category: CATEGORIES[0],
    ageGroup: AGE_GROUPS[0],
    rentPrice: 50,
    imageUrls: [''],
    stock: 5
  });

  const handleEditClick = (book: Book) => {
    setEditingId(book.id);
    setFormData({
      ...book,
      imageUrls: book.imageUrls.length > 0 ? [...book.imageUrls] : ['']
    });
    setIsAdding(false);
  };

  const handleAddClick = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      title: '',
      author: '',
      description: '',
      category: CATEGORIES[0],
      ageGroup: AGE_GROUPS[0],
      rentPrice: 50,
      imageUrls: [`https://picsum.photos/seed/${Math.random()}/400/600`],
      stock: 5
    });
  };

  const handleSave = () => {
    const cleanImageUrls = (formData.imageUrls || []).filter(url => url.trim() !== '');
    if (cleanImageUrls.length === 0) {
      alert("Please add at least one image URL or upload a file.");
      return;
    }

    const finalData = { ...formData, imageUrls: cleanImageUrls };

    if (editingId) {
      onUpdate(finalData as Book);
      setEditingId(null);
    } else {
      const newBook = { ...finalData, id: Date.now().toString() } as Book;
      onAdd(newBook);
      setIsAdding(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!formData.title || !formData.author) {
      alert("Please enter a title and author first.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateBookDescription(formData.title, formData.author);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleImageUrlChange = (index: number, value: string) => {
    const newUrls = [...(formData.imageUrls || [])];
    newUrls[index] = value;
    setFormData({ ...formData, imageUrls: newUrls });
  };

  const addImageUrlSlot = () => {
    if ((formData.imageUrls || []).length < 5) {
      setFormData({ ...formData, imageUrls: [...(formData.imageUrls || []), ''] });
    }
  };

  const removeImageUrlSlot = (index: number) => {
    const newUrls = (formData.imageUrls || []).filter((_, i) => i !== index);
    setFormData({ ...formData, imageUrls: newUrls.length > 0 ? newUrls : [''] });
  };

  // Drag and Drop Logic
  const processFiles = (files: FileList) => {
    const currentUrls = [...(formData.imageUrls || [])].filter(url => url.trim() !== '');
    const remainingSlots = 5 - currentUrls.length;
    
    if (remainingSlots <= 0) {
      alert("Maximum 5 images reached.");
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    
    filesToProcess.forEach(file => {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFormData(prev => {
          const updatedUrls = [...(prev.imageUrls || [])].filter(url => url.trim() !== '');
          if (updatedUrls.length < 5) {
            return { ...prev, imageUrls: [...updatedUrls, result] };
          }
          return prev;
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-kids font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your book rental inventory</p>
        </div>
        {!isAdding && !editingId && (
          <button 
            onClick={handleAddClick}
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-sky-100 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add New Book
          </button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="mb-12 bg-white p-8 rounded-3xl shadow-xl border border-sky-100 animate-in fade-in slide-in-from-top-4 duration-500">
          <h2 className="text-2xl font-kids font-bold text-slate-800 mb-8">{isAdding ? 'Add New Book' : 'Edit Book'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Book Title</label>
                <input 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Author</label>
                <input 
                  value={formData.author} 
                  onChange={e => setFormData({...formData, author: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">Book Images (Up to 5)</label>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-1 rounded hover:bg-sky-100 transition-colors border border-sky-200"
                    >
                      Upload Files
                    </button>
                    {(formData.imageUrls || []).length < 5 && (
                      <button 
                        onClick={addImageUrlSlot}
                        className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded hover:bg-slate-200 transition-colors border border-slate-300"
                      >
                        + Add URL
                      </button>
                    )}
                  </div>
                </div>

                {/* Drag and Drop Zone */}
                <div 
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`mb-6 border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                    isDragging ? 'border-sky-500 bg-sky-50 scale-[1.02]' : 'border-slate-300 bg-white hover:border-sky-300'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    multiple 
                    accept="image/*" 
                    onChange={handleFileSelect} 
                  />
                  <div className="flex flex-col items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-10 w-10 ${isDragging ? 'text-sky-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    <p className="text-sm font-bold text-slate-600">Drag and drop book images here</p>
                    <p className="text-xs text-slate-400">or click to browse local files</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {(formData.imageUrls || []).map((url, index) => (
                    <div key={index} className="flex gap-3 items-center group">
                      <div className="w-12 h-16 bg-white border border-slate-200 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                        {url ? (
                          <img src={url} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-50">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
                          </div>
                        )}
                      </div>
                      <input 
                        value={url} 
                        placeholder={`Image URL or data ${index + 1}`}
                        onChange={e => handleImageUrlChange(index, e.target.value)}
                        className="flex-grow bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all"
                      />
                      <button 
                        onClick={() => removeImageUrlSlot(index)}
                        className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Category</label>
                  <select 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Age Group</label>
                  <select 
                    value={formData.ageGroup} 
                    onChange={e => setFormData({...formData, ageGroup: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    {AGE_GROUPS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">Description</label>
                  <button 
                    onClick={handleGenerateAI}
                    disabled={isGenerating}
                    className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-1 rounded hover:bg-sky-100 flex items-center gap-1 transition-colors"
                  >
                    {isGenerating ? 'Thinking...' : '✨ Magic AI Fill'}
                  </button>
                </div>
                <textarea 
                  rows={4}
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Reference Rent (₹/wk)</label>
                  <input 
                    type="number"
                    step="1"
                    value={formData.rentPrice} 
                    onChange={e => setFormData({...formData, rentPrice: parseFloat(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Initial Stock</label>
                  <input 
                    type="number"
                    value={formData.stock} 
                    onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-4 border-t border-slate-100 pt-8">
            <button 
              onClick={handleSave}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-100 active:scale-[0.98]"
            >
              Save Book to Catalogue
            </button>
            <button 
              onClick={() => {setIsAdding(false); setEditingId(null);}}
              className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-10 py-4 rounded-xl font-bold transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Book Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Stock</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {books.map(book => (
              <tr key={book.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={book.imageUrls[0]} className="w-10 h-14 rounded shadow-sm object-cover" alt="" />
                    <div>
                      <p className="font-bold text-slate-900 line-clamp-1">{book.title}</p>
                      <p className="text-xs text-slate-400">{book.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">{book.category}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-bold ${book.stock < 3 ? 'text-rose-500' : 'text-slate-600'}`}>{book.stock} left</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => handleEditClick(book)}
                      className="p-2 text-slate-400 hover:text-sky-500 hover:bg-sky-50 rounded-lg transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => { if(confirm('Delete book?')) onDelete(book.id); }}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {books.length === 0 && (
          <div className="p-20 text-center text-slate-400 italic">No books in inventory. Start by adding one.</div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
