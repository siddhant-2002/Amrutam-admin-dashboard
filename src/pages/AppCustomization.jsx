import React, { useState } from 'react';
import { 
  Search, 
  RotateCcw, 
  Plus, 
  ArrowUpDown, 
  Download, 
  GripVertical, 
  ChevronDown, 
  ChevronRight
} from 'lucide-react';

const AppCustomization = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showReplaceModal, setShowReplaceModal] = useState(false);
  const [addToHomepage, setAddToHomepage] = useState(false);
  
  const [activeMainTab, setActiveMainTab] = useState('FAQ');
  const [activeSubTab, setActiveSubTab] = useState('Consumer');
  const [activeCategory, setActiveCategory] = useState('Consultation');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const mainTabs = ['Banners', 'Per Page Products', 'Ingredients', 'FAQ'];
  const categories = ['Consultation', 'Shop', 'Wallet', 'Forum', 'Additional'];

  // Initial Data moved to state to allow modification
  const [consumerFaqData, setConsumerFaqData] = useState([
    { id: 1, question: "What types of consultations are available?" },
    { id: 2, question: "Can I get refund for the wallet money?" },
    { id: 3, question: "What is the Amrutam Forum?" },
    { id: 4, question: "Can I pause the audio consultation?" },
    { id: 5, question: "Can I pause the audio consultation?" },
    { id: 6, question: "Is there a minimum duration for an audio consultation?" },
    { id: 7, question: "Is there a minimum duration for an audio consultation?" },
    { id: 8, question: "What is the Amrutam Forum?" },
  ]);

  const [doctorFaqData, setDoctorFaqData] = useState([
    { id: 101, question: "What types of consultations are available?" },
    { id: 102, question: "Can I get refund for the wallet money?" },
    { id: 103, question: "What is the Amrutam Forum?" },
    { id: 104, question: "Can I pause the audio consultation?" },
    { id: 105, question: "Can I pause the audio consultation?" },
    { id: 106, question: "Is there a minimum duration for an audio consultation?" },
    { id: 107, question: "Is there a minimum duration for an audio consultation?" },
    { id: 108, question: "What is the Amrutam Forum?" },
  ]);

  const currentFaqData = activeSubTab === 'Consumer' ? consumerFaqData : doctorFaqData;

  const handleExpand = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const [formData, setFormData] = useState({
    title: '',
    question: '',
    answer: ''
  });
  
  const [selectedReplacementId, setSelectedReplacementId] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitNew = () => {
    if (!formData.title.trim() || !formData.question.trim() || !formData.answer.trim()) {
      alert("Please fill in all required fields (Title, Question, Answer).");
      return;
    }

    if (addToHomepage) {
      setShowLimitModal(true);
    } else {
      // Add to list (Logic to append new item)
      const newItem = { 
        id: Date.now(), 
        question: formData.question 
      };
      
      if (activeSubTab === 'Consumer') {
        setConsumerFaqData(prev => [newItem, ...prev]);
      } else {
        setDoctorFaqData(prev => [newItem, ...prev]);
      }

      setIsAdding(false);
      setFormData({ title: '', question: '', answer: '' });
      setAddToHomepage(false);
    }
  };

  const handleProceedReplace = () => {
    setShowLimitModal(false);
    setShowReplaceModal(true);
  };

  const handleFinalReplace = () => {
    if (!selectedReplacementId) {
      alert("Please select a question to replace.");
      return;
    }

    const newItem = { 
      id: selectedReplacementId, // Keep same ID or generate new? keeping ID might preserve position
      question: formData.question 
    };

    const updateData = (prev) => prev.map(item => item.id === selectedReplacementId ? newItem : item);

    if (activeSubTab === 'Consumer') {
      setConsumerFaqData(updateData);
    } else {
      setDoctorFaqData(updateData);
    }

    setShowReplaceModal(false);
    setIsAdding(false);
    setFormData({ title: '', question: '', answer: '' });
    setAddToHomepage(false);
    setSelectedReplacementId(null);
  };

  return (
    <div className="space-y-6 relative">
       {/* Modals Overlay */}
       {(showLimitModal || showReplaceModal) && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           
           {/* Limit Modal */}
           {showLimitModal && (
             <div className="bg-white rounded-2xl p-6 md:p-8 w-[90%] max-w-[400px] text-center shadow-xl transform transition-all">
                <h3 className="text-red-500 font-medium mb-4 text-sm mt-4">Homepage already has maximum number of FAQ's.</h3>
                <p className="text-gray-900 font-bold text-lg mb-8">Would you like to replace it instead ?</p>
                <div className="flex gap-4 justify-center">
                   <button 
                     onClick={() => setShowLimitModal(false)}
                     className="px-6 py-2.5 rounded-lg border border-primary text-primary font-semibold hover:bg-gray-50 transition-colors"
                   >
                     Cancel
                   </button>
                   <button 
                     onClick={handleProceedReplace}
                     className="px-6 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
                   >
                     Replace
                   </button>
                </div>
             </div>
           )}

           {/* Replace Modal */}
           {showReplaceModal && (
             <div className="bg-white rounded-2xl w-[90%] max-w-[600px] shadow-xl flex flex-col max-h-[80vh]">
                <div className="p-6 md:p-8 pb-4 text-center">
                   <h3 className="text-lg font-bold text-gray-900">Select the question that you would like to replace it with</h3>
                </div>
                
                <div className="overflow-y-auto px-6 flex-1">
                   <div className="space-y-2">
                      {/* Using slice to show a subset as 'homepage questions' */}
                      {currentFaqData.slice(0, 5).map((item) => (
                        <div 
                          key={item.id} 
                          className={`flex items-center gap-4 p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 cursor-pointer ${selectedReplacementId === item.id ? 'bg-gray-50' : ''}`}
                          onClick={() => setSelectedReplacementId(item.id)}
                        >
                           <div className={`w-5 h-5 rounded border flex items-center justify-center ${selectedReplacementId === item.id ? 'border-primary bg-primary text-white' : 'border-gray-300'}`}>
                              {selectedReplacementId === item.id && <div className="w-2 h-2 bg-white rounded-full" />}
                           </div>
                           <div className="flex-1 text-sm font-medium text-gray-700">{item.question}</div>
                           <ChevronDown size={20} className="text-gray-400" />
                        </div>
                      ))}
                   </div>
                </div>

                <div className="p-6 flex justify-center gap-4 border-t border-gray-100">
                   <button 
                     onClick={() => setShowReplaceModal(false)}
                     className="px-6 py-2.5 rounded-lg text-gray-500 font-medium hover:bg-gray-50 transition-colors"
                   >
                     Cancel
                   </button>
                   <button 
                     onClick={handleFinalReplace}
                     className={`px-8 py-2.5 rounded-lg text-white font-semibold transition-colors ${selectedReplacementId ? 'bg-primary hover:bg-primary/90' : 'bg-gray-300 cursor-not-allowed'}`}
                     disabled={!selectedReplacementId}
                   >
                     Replace
                   </button>
                </div>
             </div>
           )}
        </div>
      )}

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
        <span className="text-gray-800 font-semibold">FAQ</span>
        <ChevronRight size={16} />
        <span>App</span>
        <ChevronRight size={16} />
        <span className="text-primary">Customization</span>
      </div>

      {/* Main Tabs */}
      <div className="bg-white p-1 rounded-xl shadow-sm flex items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {mainTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveMainTab(tab)}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeMainTab === tab
                ? 'bg-primary-light text-primary font-semibold border-b-2 border-primary rounded-b-none'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
             style={
              activeMainTab === tab 
                ? { backgroundColor: '#fff', color: '#3A643B', borderBottom: '3px solid #3A643B', borderRadius: 0 }
                : {}
             }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Sub Tabs (Consumer/Doctor) */}
      <div className="bg-white rounded-xl shadow-sm p-2 flex">
        {['Consumer', 'Doctor'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`flex-1 py-2 text-center text-sm font-medium transition-all relative ${
              activeSubTab === tab ? 'text-primary font-bold' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeSubTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-t-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        
        {!isAdding ? (
          <>
            {/* List View Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div className="text-base font-bold text-gray-800">FAQ List</div>
              
              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-start md:justify-end">
                <div className="relative w-full md:w-64 order-1 md:order-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search here" 
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm border-none outline-none focus:ring-1 focus:ring-primary/20"
                  />
                </div>
                
                <div className="flex items-center gap-2 order-2 md:order-none">
                  <button className="p-2 text-primary bg-primary-light rounded-lg hover:bg-opacity-80 transition-colors">
                    <RotateCcw size={20} />
                  </button>
                  
                  <button 
                    onClick={() => setIsAdding(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors whitespace-nowrap"
                  >
                    <Plus size={18} />
                    Add New FAQ
                  </button>
                  
                  <button className="p-2 text-gray-500 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <ArrowUpDown size={20} />
                  </button>
                  
                  <button className="p-2 text-gray-500 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-8 border-b border-gray-100 mb-4 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`pb-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                    activeCategory === cat ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></div>
                  )}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="border border-gray-100 rounded-xl overflow-hidden">
              {currentFaqData.map((item, index) => (
                <div 
                  key={item.id}
                  className={`flex items-center gap-4 p-4 bg-white border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors`}
                >
                  <div className="cursor-move text-gray-300">
                    <GripVertical size={20} />
                  </div>
                  
                  <div className="flex items-center justify-center w-5 h-5 border border-gray-300 rounded text-transparent">
                     <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                  </div>

                  <div className="flex-1 text-sm font-medium text-gray-700">
                    {item.question}
                  </div>

                  <button 
                    onClick={() => handleExpand(item.id)}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {expandedFaq === item.id ? <ChevronDown size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>
              ))}
            </div>

            {/* Paginationish footer */}
            <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
               <div>Rows per page: 8</div>
               <div className="flex items-center gap-4">
                  <span>1-8 of 80</span>
                  <div className="flex gap-2">
                     <button className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronDown className="rotate-90" size={14}/></button>
                     <button className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronRight size={14}/></button>
                  </div>
               </div>
            </div>
          </>
        ) : (
          /* Add New View */
          <div>
             <h2 className="text-lg font-bold text-gray-800 mb-8">Add New FAQ</h2>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div className="flex flex-col gap-2">
                   <label className="text-xs font-semibold text-gray-700">Select Platform <span className="text-red-500">*</span></label>
                   <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700">
                      Consumer Web
                   </div>
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-xs font-semibold text-gray-700">Select Title <span className="text-red-500">*</span></label>
                   <input 
                      type="text" 
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" 
                   />
                </div>
             </div>

             <div className="mb-8">
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setAddToHomepage(!addToHomepage)}
                >
                   <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${addToHomepage ? 'bg-primary border-primary' : 'border-gray-400'}`}>
                      {addToHomepage && <div className="w-2 h-2 bg-white rounded-full"></div>}
                   </div>
                   <span className="text-sm font-medium text-gray-700">Add to homepage as well</span>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="flex flex-col gap-2">
                   <label className="text-xs font-semibold text-gray-700">Add Question <span className="text-red-500">*</span></label>
                   <textarea 
                      rows={6} 
                      value={formData.question}
                      onChange={(e) => handleInputChange('question', e.target.value)}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none"
                   ></textarea>
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-xs font-semibold text-gray-700">Add Answer <span className="text-red-500">*</span></label>
                   <textarea 
                      rows={6} 
                      value={formData.answer}
                      onChange={(e) => handleInputChange('answer', e.target.value)}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none"
                   ></textarea>
                </div>
             </div>

             <div className="flex justify-end gap-4">
               <button 
                  onClick={() => setFormData({ title: '', question: '', answer: '' })}
                  className="px-10 py-3 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition-colors"
               >
                  Clear all
               </button>
               <button 
                  onClick={handleSubmitNew}
                  className="px-10 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
               >
                  Submit
               </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppCustomization;
