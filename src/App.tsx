import React, { useState } from 'react';
import { 
  Home, Users, Archive, User, Camera, 
  CheckCircle2, Clock, AlertTriangle, ChevronRight, 
  ScanLine, Pill, Activity, Settings, Bell, 
  HeartPulse, ShieldAlert, PlusCircle, ArrowRight, X, Calendar, Edit2, Edit3, ShoppingCart, Trash2, Search, Plus,
  ChevronLeft, FileText, CalendarDays
} from 'lucide-react';

// --- 模拟家庭成员数据 ---
const initialFamilyMembers = [
  { id: 'm1', name: '我自己', role: 'self', avatar: '👨‍💻', color: 'emerald', action: '服用/使用' },
  { id: 'm2', name: '果果', role: 'child', avatar: '👶', color: 'amber', action: '辅助喂药' },
  { id: 'm3', name: '老爸', role: 'parent', avatar: '👴', color: 'violet', action: '提醒服药' }
];

// --- 模拟丰富的药箱存量数据 ---
const mockInventory = [
  { id: 101, name: '布洛芬混悬液 (美林)', ownerId: 'm2', stock: '剩余 20ml', maxStock: '100ml', status: 'normal', exp: '2027-05', tag: '退烧急用' },
  { id: 103, name: '氯雷他定糖浆', ownerId: 'm2', stock: '剩余 1 瓶', maxStock: '1瓶', status: 'normal', exp: '2026-08', tag: '抗过敏' },
  { id: 105, name: '蒙脱石散', ownerId: 'm2', stock: '剩余 2 袋', maxStock: '10袋', status: 'expired', exp: '2025-12', tag: '止泻' }, 
  { id: 102, name: '苯磺酸氨氯地平片', ownerId: 'm3', stock: '剩余 4 片', maxStock: '28片', status: 'warning', exp: '2026-10', tag: '降压药' }, 
  { id: 106, name: '阿托伐他汀钙片', ownerId: 'm3', stock: '剩余 21 片', maxStock: '28片', status: 'normal', exp: '2027-01', tag: '降脂药' },
  { id: 104, name: '维生素C泡腾片', ownerId: 'm1', stock: '剩余 10 片', maxStock: '20片', status: 'normal', exp: '2026-12', tag: '日常保健' },
  { id: 107, name: '醋酸曲安奈德尿素乳膏', ownerId: 'm1', stock: '剩余 0.5 支', maxStock: '1支', status: 'normal', exp: '2027-11', tag: '外涂' },
];

// --- 模拟今日全局任务数据 ---
const initialTasks = [
  { id: 't1', medName: '布洛芬混悬液', dose: '4ml', time: '08:00', patientId: 'm2', type: '口服', status: 'done', special: '' },
  { id: 't2', medName: '苯磺酸氨氯地平片', dose: '1片', time: '08:00', patientId: 'm3', type: '口服', status: 'missed', special: '饭后服用' },
  { id: 't3', medName: '布洛芬混悬液', dose: '4ml', time: '14:00', patientId: 'm2', type: '口服', status: 'pending', isPRN: true, special: '体温>38.5℃使用' },
  { id: 't4', medName: '阿托伐他汀钙片', dose: '1片', time: '20:00', patientId: 'm3', type: '口服', status: 'pending', special: '' },
];

// --- [核心升级] 模拟新拍病历解析数据：增加 totalQuantity 和 totalUnit 字段 ---
const todayStr = new Date().toISOString().split('T')[0];
const newExtractedData = [
  { id: 1, name: '醋酸曲安奈德尿素乳膏', type: '外涂', dose: '0.5g', doseAmount: '0.5', doseUnit: '自定义', customUnit: 'g', part: '双手', freqType: 'daily', interval: 1, times: ['08:00', '20:00'], special: '', timingNature: '无特殊要求', planType: 'long_term', startDate: todayStr, endDate: '', totalQuantity: 2, totalUnit: '支' },
  { id: 2, name: '他克莫司软膏 0.1%', type: '外涂', dose: '0.1g', doseAmount: '0.1', doseUnit: '自定义', customUnit: 'g', part: '面部', freqType: 'daily', interval: 1, times: ['08:00', '20:00'], special: '维持治疗', timingNature: '无特殊要求', planType: 'long_term', startDate: todayStr, endDate: '', totalQuantity: 1, totalUnit: '支' },
  { id: 5, name: '氢化可的松乳膏', type: '外搽', dose: '适量', doseAmount: '', doseUnit: '适量', customUnit: '', part: '面部红斑', freqType: 'daily', interval: 1, times: ['12:30'], special: '不超过1周', timingNature: '无特殊要求', planType: 'long_term', startDate: todayStr, endDate: '', warning: true, totalQuantity: 1, totalUnit: '支' }
];

// --- 模拟家庭成员详情数据 ---
const mockMemberDetails: Record<string, any> = {
  'm1': { age: '32岁', weight: '55kg', bloodType: 'B型', allergies: [], conditions: ['无'], adherence: 85, history: [{date: '2023-05-20', desc: '年度体检', type: '体检'}] },
  'm2': { age: '5岁', weight: '18kg', bloodType: 'A型', allergies: ['头孢类', '芒果'], conditions: ['季节性哮喘'], adherence: 100, history: [{date: '2023-11-02', desc: '儿童医院 - 呼吸科', type: '复诊'}, {date: '2023-09-15', desc: '社区门诊 - 雾化治疗', type: '门诊'}] },
  'm3': { age: '68岁', weight: '72kg', bloodType: 'O型', allergies: ['青霉素'], conditions: ['高血压', '轻度脂肪肝'], adherence: 92, history: [{date: '2023-10-12', desc: '社区医院 - 常规复查', type: '复诊'}, {date: '2023-08-05', desc: '市人民医院 - 心内科', type: '急诊'}] },
};

export default function App() {
  const [familyMembers, setFamilyMembers] = useState(initialFamilyMembers);
  const [currentTab, setCurrentTab] = useState('home'); 
  const [appState, setAppState] = useState('normal'); 
  
  // 首页状态
  const [homeFilter, setHomeFilter] = useState('all');
  const [tasks, setTasks] = useState(initialTasks);
  
  // 药箱状态
  const [inventory, setInventory] = useState(mockInventory);
  const [activeBoxTab, setActiveBoxTab] = useState('m1'); 
  const [searchQuery, setSearchQuery] = useState('');

  // 计划状态
  const [medicationPlans, setMedicationPlans] = useState([
    {
      id: 'p1',
      name: '果果 2026/3/1 的用药计划',
      patientId: 'm2',
      startDate: '2026-03-01',
      endDate: '',
      meds: ['布洛芬混悬液', '氯雷他定糖浆'],
      status: 'active'
    }
  ]);

  // 核对页状态
  const [verifyPatient, setVerifyPatient] = useState(familyMembers[0]);
  const [extractedMeds, setExtractedMeds] = useState(newExtractedData);
  const [expandedMedId, setExpandedMedId] = useState<number | null>(null);
  const [planName, setPlanName] = useState(`${familyMembers[0].name} ${new Date().toLocaleDateString()} 的用药计划`);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [planSource, setPlanSource] = useState<'ai' | 'manual'>('ai');
  const [showSelectDrugModal, setShowSelectDrugModal] = useState(false);
  const [drugSearchQuery, setDrugSearchQuery] = useState('');

  // 手动添加药品表单状态 (路径二)
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '', quantity: 1, unit: '盒', ownerId: 'm1', exp: '2026-12', tag: '日常备药'
  });

  // 家庭成员详情状态
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [memberDetailTab, setMemberDetailTab] = useState<'meds' | 'profile' | 'history'>('meds');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberForm, setNewMemberForm] = useState({ name: '', age: '', gender: '男', avatar: '👨' });

  // --- 交互处理函数 ---
  const toggleTask = (taskId) => setTasks(tasks.map(t => {
    if (t.id === taskId) {
      const newStatus = t.status === 'done' ? 'pending' : 'done';
      return { ...t, status: newStatus };
    }
    return t;
  }));

  const handleAddMember = () => {
    if (!newMemberForm.name) return;
    const newId = `m${familyMembers.length + 1}`;
    const newMember = {
      id: newId,
      name: newMemberForm.name,
      color: 'blue',
      avatar: newMemberForm.avatar,
      action: '日常保健'
    };
    
    // Add default details for the new member
    mockMemberDetails[newId] = {
      age: newMemberForm.age ? `${newMemberForm.age}岁` : '未知',
      weight: '未知',
      bloodType: '未知',
      allergies: [],
      conditions: ['无'],
      adherence: 100,
      history: []
    };

    setFamilyMembers([...familyMembers, newMember]);
    setShowAddMemberModal(false);
    setNewMemberForm({ name: '', age: '', gender: '男', avatar: '👨' });
  };

  const handleScan = () => {
    setShowAddMenu(false);
    setPlanSource('ai');
    setExtractedMeds(newExtractedData);
    setPlanName(`${verifyPatient.name} ${new Date().toLocaleDateString()} 的用药计划`);
    setAppState('scanning');
    setTimeout(() => { setAppState('verification'); }, 2000);
  };

  const handleManualPlan = () => {
    setShowAddMenu(false);
    setPlanSource('manual');
    setExtractedMeds([]);
    setPlanName(`${verifyPatient.name} ${new Date().toLocaleDateString()} 的用药计划`);
    setAppState('verification');
  };

  // [核心升级] 动态调节入库总量
  const updateMedTotal = (id, delta) => {
    setExtractedMeds(extractedMeds.map(m => 
      m.id === id ? { ...m, totalQuantity: Math.max(1, m.totalQuantity + delta) } : m
    ));
  };

  const handleGeneratePlan = () => {
    if (extractedMeds.length === 0) return;

    // 1. 生成日程任务
    const newTasks = extractedMeds.flatMap(med => 
      med.times.map((t, idx) => ({
        id: `new_${med.id}_${idx}`, medName: med.name, dose: med.dose, time: t,
        patientId: verifyPatient.id, type: med.type, done: false, part: med.part,
        special: med.special, warning: med.warning
      }))
    );
    setTasks([...tasks, ...newTasks].sort((a, b) => a.time.localeCompare(b.time)));
    
    // 2. [核心升级] 自动存入药箱，基于 AI 提取并经用户确认的“总量”
    const newBoxItems = extractedMeds
      .filter(med => med.isNewToInventory !== false)
      .map(med => ({
        id: 200 + med.id, 
        name: med.name, 
        ownerId: verifyPatient.id, 
        stock: `剩余 ${med.totalQuantity} ${med.totalUnit}`,  // 真实基数写入
        maxStock: `${med.totalQuantity}${med.totalUnit}`,     // 真实基数写入
        status: 'normal', 
        exp: '未知(待补)', // 病历通常不包含效期，提示用户后续补充
        tag: '处方药',
        source: planSource
      }));
    setInventory([...newBoxItems, ...inventory]);

    // 3. 存入用药计划
    const newPlan = {
      id: `plan_${Date.now()}`,
      name: planName,
      patientId: verifyPatient.id,
      startDate: new Date().toISOString().split('T')[0],
      endDate: extractedMeds.some(m => m.planType === 'long_term') ? '' : extractedMeds[0]?.endDate || '',
      meds: extractedMeds.map(m => m.name),
      status: 'active'
    };
    setMedicationPlans([newPlan, ...medicationPlans]);

    setAppState('normal');
    setCurrentTab('home');
    setHomeFilter(verifyPatient.id); 
  };

  // [路径二] 手动日常备药入库逻辑
  const handleSaveMedicine = () => {
    if (!addForm.name.trim()) { alert("请输入药品名称"); return; }
    const newItem = {
      id: Date.now(), name: addForm.name, ownerId: addForm.ownerId,
      stock: `剩余 ${addForm.quantity} ${addForm.unit}`, maxStock: `${addForm.quantity}${addForm.unit}`,
      status: 'normal', exp: addForm.exp, tag: addForm.tag
    };
    setInventory([newItem, ...inventory]);
    setActiveBoxTab(addForm.ownerId);
    setShowAddModal(false);
    // 重置表单
    setAddForm({ name: '', quantity: 1, unit: '盒', ownerId: 'm1', exp: '2026-12', tag: '日常备药' });
  };

  const updateMedConfig = (id, field, value) => {
    setExtractedMeds(extractedMeds.map(m => {
      if (m.id === id) {
        const updated = { ...m, [field]: value };
        
        // Update dose string
        if (field === 'doseAmount' || field === 'doseUnit' || field === 'customUnit') {
          updated.dose = updated.doseUnit === '适量' ? '适量' : `${updated.doseAmount}${updated.doseUnit === '自定义' ? updated.customUnit : updated.doseUnit}`;
        }
        
        // Update freqDisplay
        if (field === 'freqType' || field === 'interval' || field === 'times') {
          if (updated.freqType === 'interval') {
            updated.freqDisplay = `每 ${updated.interval} 天 ${updated.times.length} 次`;
          } else if (updated.freqType === 'daily') {
            updated.freqDisplay = `每天 ${updated.times.length} 次`;
          } else if (updated.freqType === 'prn') {
            updated.freqDisplay = '必要时 (PRN)';
          }
        }
        
        return updated;
      }
      return m;
    }));
  };

  // --- 渲染组件 ---
  const renderMemberDetail = () => {
    const member = familyMembers.find(m => m.id === selectedMemberId);
    if (!member) return null;
    const details = mockMemberDetails[member.id];

    return (
      <div className="flex flex-col min-h-full bg-zinc-50 pb-8 animate-in slide-in-from-right-8 duration-300">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-zinc-100 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSelectedMemberId(null)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors">
            <ChevronLeft size={24} className="text-zinc-700" />
          </button>
          <h1 className="text-lg font-bold text-zinc-900">{member.name}的健康主页</h1>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors">
            <Settings size={20} className="text-zinc-700" />
          </button>
        </div>

        {/* Hero Card */}
        <div className="px-6 pt-6 pb-4">
          <div className={`bg-gradient-to-br from-${member.color}-500 to-${member.color}-600 rounded-[32px] p-6 text-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl shadow-inner border border-white/20">
                {member.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-black">{member.name}</h2>
                  <span className="px-2 py-0.5 bg-white/20 rounded-md text-xs font-bold backdrop-blur-md">{member.action}</span>
                </div>
                <div className="flex items-center gap-3 text-${member.color}-100 text-sm font-medium mt-2">
                  <span className="flex items-center gap-1"><User size={14}/> {details.age}</span>
                  <span className="w-1 h-1 rounded-full bg-white/50"></span>
                  <span className="flex items-center gap-1"><Activity size={14}/> {details.weight}</span>
                  <span className="w-1 h-1 rounded-full bg-white/50"></span>
                  <span className="flex items-center gap-1"><HeartPulse size={14}/> {details.bloodType}</span>
                </div>
              </div>
            </div>
            
            {/* Allergies Warning */}
            {details.allergies.length > 0 && (
              <div className="mt-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 flex items-start gap-3">
                <AlertTriangle size={18} className="text-rose-200 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-rose-100 font-bold mb-1">过敏史 / 禁忌</p>
                  <div className="flex flex-wrap gap-2">
                    {details.allergies.map((allergy: string) => (
                      <span key={allergy} className="px-2 py-1 bg-rose-500/40 rounded-lg text-xs font-bold text-white border border-rose-400/50">{allergy}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Segmented Control */}
        <div className="px-6 py-2 sticky top-[60px] z-10 bg-zinc-50/90 backdrop-blur-md">
          <div className="flex p-1 bg-zinc-200/50 rounded-2xl">
            {[
              { id: 'meds', label: '当前用药', icon: Pill },
              { id: 'profile', label: '健康档案', icon: FileText },
              { id: 'history', label: '就诊记录', icon: Clock }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setMemberDetailTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-bold rounded-xl transition-all ${memberDetailTab === tab.id ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
              >
                <tab.icon size={16} className={memberDetailTab === tab.id ? `text-${member.color}-500` : ''} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="px-6 pt-4 space-y-6">
          {memberDetailTab === 'meds' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              {/* Adherence Card */}
              <div className="bg-white rounded-[24px] p-5 border border-zinc-200 shadow-sm mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-zinc-500 mb-1">本月按时服药率</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-zinc-800">{details.adherence}</span>
                    <span className="text-lg font-bold text-zinc-500">%</span>
                  </div>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-emerald-100 flex items-center justify-center relative">
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-emerald-500"
                      strokeDasharray={`${details.adherence}, 100`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke="currentColor" strokeWidth="4"
                    />
                  </svg>
                  <Activity size={20} className="text-emerald-500" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-zinc-800 mb-4">用药计划</h3>
              <div className="space-y-3 mb-6">
                {medicationPlans.filter(p => p.patientId === member.id).length > 0 ? (
                  medicationPlans.filter(p => p.patientId === member.id).map(plan => (
                    <div key={plan.id} className={`bg-white rounded-2xl p-4 border shadow-sm transition-all ${plan.status === 'paused' ? 'border-zinc-200 opacity-70' : 'border-emerald-100'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-bold text-zinc-900 text-[15px]">{plan.name}</h4>
                          <p className="text-xs text-zinc-500 mt-1">开始时间: {plan.startDate} {plan.endDate ? `至 ${plan.endDate}` : '(长期)'}</p>
                        </div>
                        <button 
                          onClick={() => {
                            setMedicationPlans(medicationPlans.map(p => 
                              p.id === plan.id ? { ...p, status: p.status === 'active' ? 'paused' : 'active' } : p
                            ));
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border ${plan.status === 'active' ? 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'}`}
                        >
                          {plan.status === 'active' ? '暂停计划' : '恢复计划'}
                        </button>
                      </div>
                      <div className="mt-3 pt-3 border-t border-zinc-100">
                        <p className="text-[11px] text-zinc-400 font-medium mb-2">包含药品：</p>
                        <div className="flex flex-wrap gap-1.5">
                          {plan.meds.map((med, idx) => (
                            <span key={idx} className="text-[10px] bg-zinc-100 text-zinc-600 px-2 py-1 rounded-md font-medium">{med}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 bg-zinc-50 rounded-2xl border border-zinc-100 text-zinc-400 font-medium text-sm">暂无用药计划</div>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-zinc-800 mb-4">今日用药任务</h3>
              <div className="space-y-3">
                {tasks.filter(t => t.patientId === member.id).length > 0 ? (
                  tasks.filter(t => t.patientId === member.id).map(task => (
                    <div key={task.id} onClick={() => toggleTask(task.id)} className={`bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md transition-all ${task.status === 'missed' ? 'border-rose-200 bg-rose-50/30' : 'border-zinc-200'}`}>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${task.status === 'done' ? 'bg-emerald-50 text-emerald-600' : task.status === 'missed' ? 'bg-rose-100 text-rose-600' : 'bg-zinc-50 text-zinc-500'}`}>
                        {task.time.split(':')[0]}<span className="text-xs ml-0.5">{task.time.split(':')[1]}</span>
                      </div>
                      <div className="flex-1">
                        <p className={`font-bold ${task.status === 'done' ? 'text-zinc-400 line-through' : task.status === 'missed' ? 'text-rose-600' : 'text-zinc-800'}`}>{task.medName}</p>
                        <p className="text-xs text-zinc-500 mt-1 font-medium">剂量: {task.dose}</p>
                      </div>
                      {task.status === 'done' ? (
                        <CheckCircle2 size={24} className="text-emerald-500" />
                      ) : task.status === 'missed' ? (
                        <AlertTriangle size={24} className="text-rose-400" />
                      ) : (
                        <button className="w-8 h-8 rounded-full border-2 border-zinc-300"></button>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-zinc-400 font-medium text-sm">今日无用药任务</div>
                )}
              </div>
            </div>
          )}

          {memberDetailTab === 'profile' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-black text-zinc-800">健康档案</h3>
                <button 
                  onClick={() => setIsEditingProfile(!isEditingProfile)} 
                  className={`text-sm font-bold px-4 py-1.5 rounded-full transition-colors ${isEditingProfile ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'}`}
                >
                  {isEditingProfile ? '保存' : '编辑'}
                </button>
              </div>
              <div className="bg-white rounded-[24px] p-5 border border-zinc-200 shadow-sm">
                <h3 className="text-sm font-bold text-zinc-500 mb-4 flex items-center gap-2"><FileText size={16}/> 基础生理指标</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-zinc-50 rounded-xl p-3 text-center border border-zinc-100">
                    <p className="text-xs text-zinc-500 font-bold mb-1">年龄</p>
                    {isEditingProfile ? (
                      <input type="text" defaultValue={details.age} className="w-full bg-white border border-zinc-200 rounded-lg px-2 py-1 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 text-center" />
                    ) : (
                      <p className="text-lg font-black text-zinc-800">{details.age}</p>
                    )}
                  </div>
                  <div className="bg-zinc-50 rounded-xl p-3 text-center border border-zinc-100">
                    <p className="text-xs text-zinc-500 font-bold mb-1">体重</p>
                    {isEditingProfile ? (
                      <input type="text" defaultValue={details.weight} className="w-full bg-white border border-zinc-200 rounded-lg px-2 py-1 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 text-center" />
                    ) : (
                      <p className="text-lg font-black text-zinc-800">{details.weight}</p>
                    )}
                  </div>
                  <div className="bg-zinc-50 rounded-xl p-3 text-center border border-zinc-100">
                    <p className="text-xs text-zinc-500 font-bold mb-1">血型</p>
                    {isEditingProfile ? (
                      <select defaultValue={details.bloodType} className="w-full bg-white border border-zinc-200 rounded-lg px-2 py-1 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 text-center">
                        <option>A型</option><option>B型</option><option>AB型</option><option>O型</option><option>未知</option>
                      </select>
                    ) : (
                      <p className="text-lg font-black text-zinc-800">{details.bloodType}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-5 border border-zinc-200 shadow-sm">
                <h3 className="text-sm font-bold text-zinc-500 mb-4 flex items-center gap-2"><AlertTriangle size={16}/> 过敏与禁忌</h3>
                {isEditingProfile ? (
                  <div className="space-y-3">
                    <textarea 
                      defaultValue={details.allergies.join('\n')} 
                      placeholder="输入过敏原，每行一个"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 min-h-[80px]"
                    />
                    <p className="text-xs text-zinc-400">每行输入一项过敏原或禁忌症</p>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {details.allergies.map((allergy, idx) => (
                      <span key={idx} className="bg-rose-50 text-rose-700 px-3 py-1.5 rounded-xl text-sm font-bold border border-rose-100">{allergy}</span>
                    ))}
                    {details.allergies.length === 0 && <span className="text-sm text-zinc-400 font-medium">无已知过敏史</span>}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-[24px] p-5 border border-zinc-200 shadow-sm">
                <h3 className="text-sm font-bold text-zinc-500 mb-4 flex items-center gap-2"><Activity size={16}/> 既往病史 / 慢性病</h3>
                {isEditingProfile ? (
                  <div className="space-y-3">
                    <textarea 
                      defaultValue={details.conditions.join('\n')} 
                      placeholder="输入既往病史，每行一个"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 min-h-[80px]"
                    />
                  </div>
                ) : (
                  details.conditions.length > 0 && details.conditions[0] !== '无' ? (
                    <div className="flex flex-wrap gap-2">
                      {details.conditions.map((cond: string) => (
                        <span key={cond} className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-sm font-bold border border-amber-100">{cond}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-500 font-medium">暂无记录</p>
                  )
                )}
              </div>
            </div>
          )}

          {memberDetailTab === 'history' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-white rounded-[24px] p-6 border border-zinc-200 shadow-sm">
                <div className="relative border-l-2 border-zinc-100 ml-3 space-y-8 pb-4">
                  {details.history.map((record: any, idx: number) => (
                    <div key={idx} className="relative pl-6">
                      <div className="absolute w-3 h-3 bg-white border-2 border-emerald-500 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                      <p className="text-xs font-bold text-zinc-400 mb-1 flex items-center gap-1.5"><CalendarDays size={12}/> {record.date}</p>
                      <h4 className="text-base font-bold text-zinc-800 mb-1">{record.desc}</h4>
                      <span className="inline-block px-2 py-1 bg-zinc-100 border border-zinc-200 text-zinc-600 rounded-md text-[10px] font-bold">{record.type}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-3 border-2 border-dashed border-zinc-200 rounded-xl text-sm font-bold text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300 transition-colors flex items-center justify-center gap-2">
                  <Plus size={16} /> 添加新记录
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderHeader = (title, subtitle = null) => (
    <div className="bg-white/80 backdrop-blur-xl pt-14 pb-4 px-6 sticky top-0 z-20 border-b border-zinc-100/80 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-xs font-semibold text-zinc-500 mt-1">{subtitle}</p>}
      </div>
      <div className="flex gap-3">
        {title === '我的日程' && <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center border border-zinc-100 cursor-pointer hover:bg-zinc-100 transition-colors"><Bell size={18} className="text-zinc-600" /></div>}
        {title === '家庭成员' && <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 flex items-center justify-center shadow-md cursor-pointer hover:shadow-lg transition-all"><PlusCircle size={20} className="text-white" /></div>}
        {title === '家庭药箱' && <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 flex items-center justify-center shadow-md cursor-pointer hover:shadow-lg transition-all" onClick={() => setShowAddModal(true)}><PlusCircle size={20} className="text-white" /></div>}
      </div>
    </div>
  );

  return (
    <div className="flex justify-center bg-zinc-100 min-h-screen font-sans">
      <div className="w-full max-w-md bg-white min-h-screen shadow-[0_0_50px_rgba(0,0,0,0.05)] relative flex flex-col overflow-hidden">
        
        {/* ==================== 状态 1：常规 Tab ==================== */}
        {appState === 'normal' && (
          <>
            {/* 1. 首页 (日程) - 保持原有华丽布局 */}
            {currentTab === 'home' && (
              <div className="flex-1 overflow-y-auto pb-28 no-scrollbar">
                {renderHeader('我的日程', '精准护航全家健康')}
                
                <div className="bg-white pt-4 pb-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] z-10 relative rounded-b-[32px] border-b border-zinc-100/50">
                  <div className="flex justify-between items-center px-6">
                    <div className="text-center opacity-40"><p className="text-xs font-bold mb-1">周二</p><p className="text-lg font-black">10</p></div>
                    <div className="text-center opacity-60"><p className="text-xs font-bold mb-1">周三</p><p className="text-lg font-black">11</p></div>
                    <div className="text-center bg-gradient-to-b from-zinc-800 to-zinc-950 text-white px-6 py-3 rounded-[20px] shadow-[0_8px_20px_rgba(0,0,0,0.15)] transform scale-105 border border-zinc-700/50">
                      <p className="text-[10px] font-bold opacity-80 mb-1 tracking-wider">今天</p><p className="text-2xl font-black leading-none">12</p>
                    </div>
                    <div className="text-center opacity-60"><p className="text-xs font-bold mb-1">周五</p><p className="text-lg font-black">13</p></div>
                    <div className="text-center opacity-40"><p className="text-xs font-bold mb-1">周六</p><p className="text-lg font-black">14</p></div>
                  </div>
                </div>

                {/* 全家健康看板 (Moved from Family Tab) */}
                <div className="px-6 mt-6 mb-2">
                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-4 text-white shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                        <Activity size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-emerald-100 text-[10px] font-bold mb-0.5">今日全家服药进度</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black leading-none">{tasks.filter(t => t.status === 'done').length}</span>
                          <span className="text-emerald-200 text-xs font-bold">/ {tasks.length}</span>
                        </div>
                      </div>
                    </div>
                    {tasks.some(t => t.status === 'missed') && (
                      <div className="bg-rose-500/20 backdrop-blur-md rounded-lg px-3 py-1.5 flex items-center gap-1.5 border border-rose-400/30">
                        <AlertTriangle size={14} className="text-rose-200" />
                        <span className="text-[10px] font-bold text-rose-100">有漏服</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="px-6 py-5 flex gap-3 overflow-x-auto no-scrollbar">
                  <button onClick={() => setHomeFilter('all')} className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${homeFilter === 'all' ? 'bg-gradient-to-tr from-zinc-800 to-zinc-950 text-white shadow-md' : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'}`}>全家日程</button>
                  {familyMembers.map(m => (
                    <button key={m.id} onClick={() => setHomeFilter(m.id)} className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${homeFilter === m.id ? `bg-${m.color}-100 text-${m.color}-800 border border-${m.color}-200 shadow-sm` : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'}`}>
                      <span className="text-base">{m.avatar}</span> {m.name}
                    </button>
                  ))}
                </div>

                <div className="px-6 pb-8 space-y-8">
                  {(() => {
                    const filteredTasks = tasks.filter(t => homeFilter === 'all' || t.patientId === homeFilter);
                    if (filteredTasks.length === 0) {
                      return (
                        <div className="flex flex-col items-center justify-center pt-12 pb-10 animate-in fade-in">
                          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle2 size={40} className="text-emerald-400" />
                          </div>
                          <p className="text-base font-bold text-zinc-600">今日暂无用药任务</p>
                          <p className="text-xs font-medium text-zinc-400 mt-1">全家健康，安心无忧</p>
                        </div>
                      );
                    }
                    return ['08:00', '12:30', '14:00', '20:00'].map(timeSlot => {
                      const slotTasks = filteredTasks.filter(t => t.time === timeSlot);
                      if (slotTasks.length === 0) return null;

                      return (
                        <div key={timeSlot} className="relative animate-in fade-in slide-in-from-bottom-2">
                          <div className="flex items-center gap-4 mb-4">
                            <h2 className="text-xl font-black text-zinc-800 tracking-tight">{timeSlot}</h2>
                            <div className="flex-1 h-px bg-zinc-200/60"></div>
                          </div>
                          <div className="space-y-4">
                            {slotTasks.map(task => {
                              const member = familyMembers.find(m => m.id === task.patientId);
                              return (
                                <div key={task.id} onClick={() => toggleTask(task.id)} className={`bg-white rounded-[24px] p-5 transition-all duration-300 ${task.status === 'done' ? 'opacity-60 bg-zinc-50/80 border border-zinc-200 shadow-none' : task.status === 'missed' ? 'border-2 border-rose-200 bg-rose-50/30 shadow-[0_8px_30px_rgba(244,63,94,0.08)] hover:-translate-y-0.5 cursor-pointer' : `border border-zinc-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 cursor-pointer`}`}>
                                  <div className="flex justify-between items-center mb-3 pb-3 border-b border-zinc-50">
                                    <div className="flex items-center gap-2">
                                      <div className={`w-8 h-8 rounded-[10px] bg-${member?.color}-100 flex items-center justify-center text-sm shadow-inner`}>{member?.avatar}</div>
                                      <span className="text-sm font-extrabold text-zinc-800">{member?.name}</span>
                                      <span className={`text-[10px] px-2 py-1 rounded-md bg-${member?.color}-50 text-${member?.color}-700 font-bold ml-1`}>{member?.action}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {task.status === 'missed' && <span className="text-[10px] px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center gap-1"><AlertTriangle size={10}/> 已漏服</span>}
                                      {task.isPRN && <span className="text-[10px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 font-bold">必要时</span>}
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-4">
                                    <button className={`w-7 h-7 rounded-full border-2 mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${task.status === 'done' ? 'bg-emerald-500 border-emerald-500' : task.status === 'missed' ? 'border-rose-400 bg-rose-50' : 'border-zinc-300'}`}>
                                      {task.status === 'done' && <CheckCircle2 size={16} className="text-white" />}
                                    </button>
                                    <div className="flex-1 min-w-0">
                                      <p className={`text-base font-bold text-zinc-900 ${task.status === 'done' ? 'line-through text-zinc-500' : ''}`}>{task.medName}</p>
                                      <div className="flex flex-wrap gap-2 mt-2.5">
                                        <span className={`text-xs px-2.5 py-1 rounded-lg font-bold ${task.status === 'missed' ? 'bg-rose-100/50 text-rose-700' : 'bg-zinc-100 text-zinc-600'}`}>剂量: <span className={task.status === 'missed' ? 'text-rose-900' : 'text-zinc-900'}>{task.dose}</span></span>
                                        {task.part && <span className="text-xs bg-violet-50 text-violet-700 px-2.5 py-1 rounded-lg font-bold">部位: {task.part}</span>}
                                      </div>
                                      {task.special && (
                                        <div className={`mt-3 p-2.5 rounded-xl text-xs flex items-start gap-2 font-bold ${task.warning ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>
                                          <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" /> 
                                          <span>{task.special}</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            )}

            {/* 2. 家人 */}
            {currentTab === 'family' && (
              selectedMemberId ? renderMemberDetail() : (
                <div className="flex-1 overflow-y-auto pb-28">
                  {renderHeader('家庭成员', `共管理 ${familyMembers.length} 位家人`)}
                  
                  {/* 家庭关怀摘要 */}
                  <div className="px-6 mt-6 mb-4">
                    <div className="bg-white rounded-[24px] p-5 border border-zinc-200 shadow-sm">
                      <h3 className="text-sm font-bold text-zinc-800 mb-4 flex items-center gap-2"><HeartPulse size={16} className="text-rose-500" /> 家庭健康概览</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                          <p className="text-2xl font-black text-zinc-800">{familyMembers.length}</p>
                          <p className="text-xs font-bold text-zinc-500 mt-1">位家人</p>
                        </div>
                        <div className="text-center p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                          <p className="text-2xl font-black text-zinc-800">4</p>
                          <p className="text-xs font-bold text-zinc-500 mt-1">在用处方</p>
                        </div>
                        <div className="text-center p-3 bg-rose-50 rounded-2xl border border-rose-100">
                          <p className="text-2xl font-black text-rose-600">1</p>
                          <p className="text-xs font-bold text-rose-600 mt-1">库存预警</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-2 space-y-4">
                    <div className="flex justify-between items-end mb-2">
                      <h3 className="text-lg font-black text-zinc-800">成员列表</h3>
                      <button onClick={() => setShowAddMemberModal(true)} className="text-emerald-600 text-sm font-bold flex items-center gap-1 hover:text-emerald-700 transition-colors bg-emerald-50 px-3 py-1.5 rounded-full"><Plus size={16}/> 添加成员</button>
                    </div>
                    {familyMembers.map(m => {
                      const details = mockMemberDetails[m.id] || { conditions: ['无'], adherence: 100 };
                      const memberTasks = tasks.filter(t => t.patientId === m.id);
                      const missedTasks = memberTasks.filter(t => t.status === 'missed').length;
                      const hasMissed = missedTasks > 0;

                      return (
                        <div key={m.id} onClick={() => setSelectedMemberId(m.id)} className="bg-white p-5 rounded-[24px] border border-zinc-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-zinc-300 hover:shadow-md transition-all relative overflow-hidden">
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${hasMissed ? 'bg-rose-500' : `bg-${m.color}-500`}`}></div>
                          <div className={`w-14 h-14 rounded-2xl bg-${m.color}-50 flex items-center justify-center text-3xl border border-${m.color}-100`}>{m.avatar}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                              <h3 className="font-extrabold text-zinc-900 text-lg">{m.name}</h3>
                              <span className="text-[10px] text-zinc-500 font-bold bg-zinc-100 px-2 py-1 rounded-md">依从性 {details.adherence}%</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1.5 overflow-hidden">
                              {hasMissed ? (
                                <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md flex items-center gap-1"><AlertTriangle size={10}/> 漏服药</span>
                              ) : details.conditions[0] !== '无' ? (
                                details.conditions.map(c => (
                                  <span key={c} className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md whitespace-nowrap">{c}</span>
                                ))
                              ) : (
                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">健康</span>
                              )}
                            </div>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center shrink-0"><ChevronRight size={16} className="text-zinc-400" /></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )
            )}

            {/* 3. 药箱 (保留完整隔离逻辑) */}
            {currentTab === 'box' && (
              <div className="flex-1 flex flex-col h-full overflow-hidden">
                {renderHeader('家庭药箱', '记录存量，效期预警')}
                
                <div className="bg-white pt-2 shadow-[0_8px_30px_rgba(0,0,0,0.03)] z-10 rounded-b-[32px] border-b border-zinc-100/50">
                  <div className="flex px-6 overflow-x-auto no-scrollbar gap-4 pb-0">
                    {familyMembers.map(m => (
                      <button key={m.id} onClick={() => setActiveBoxTab(m.id)} className={`relative flex-1 flex flex-col items-center pt-2 pb-4 min-w-[72px] transition-all`}>
                        <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center text-2xl transition-all duration-300 ${activeBoxTab === m.id ? `bg-${m.color}-100 shadow-inner scale-110` : 'bg-zinc-50 grayscale-[50%]'}`}>{m.avatar}</div>
                        <span className={`text-xs mt-3 font-bold ${activeBoxTab === m.id ? `text-${m.color}-700` : 'text-zinc-400'}`}>{m.name}的药</span>
                        {activeBoxTab === m.id && <div className={`absolute bottom-0 w-10 h-1.5 rounded-t-full bg-${m.color}-500`}></div>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-5">
                  <div className="bg-white rounded-[20px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-zinc-100 flex items-center px-4 py-3.5">
                    <Search size={20} className="text-zinc-400 mr-3" />
                    <input type="text" placeholder={`在 ${familyMembers.find(m=>m.id === activeBoxTab)?.name} 的药箱中搜索...`} className="bg-transparent outline-none flex-1 text-sm font-bold text-zinc-800 placeholder-zinc-400" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-5 no-scrollbar">
                  {(() => {
                    const activeMember = familyMembers.find(m => m.id === activeBoxTab);
                    const memberMeds = inventory.filter(i => i.ownerId === activeBoxTab && i.name.includes(searchQuery));
                    
                    if (memberMeds.length === 0) {
                      return (
                        <div className="flex flex-col items-center justify-center pt-20">
                          <Archive size={48} className="text-zinc-200 mb-4" />
                          <p className="text-sm font-bold text-zinc-400">该药箱空空如也</p>
                          <button onClick={() => setShowAddModal(true)} className="mt-5 px-5 py-2.5 bg-gradient-to-tr from-zinc-800 to-zinc-950 text-white rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all">+ 手动添加药品</button>
                        </div>
                      );
                    }

                    return memberMeds.map(item => (
                      <div key={item.id} className="bg-white rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-zinc-100 overflow-hidden relative group animate-in fade-in slide-in-from-bottom-2 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all">
                        <div className={`absolute left-0 top-0 bottom-0 w-2 ${item.status === 'expired' ? 'bg-zinc-300' : item.status === 'warning' ? 'bg-rose-500' : `bg-${activeMember?.color}-400`}`}></div>
                        <div className="p-5 pl-6">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1 pr-3">
                              <h3 className={`font-extrabold text-base leading-tight mb-2 ${item.status === 'expired' ? 'text-zinc-400 line-through decoration-zinc-300' : 'text-zinc-900'}`}>{item.name}</h3>
                              <div className="flex items-center gap-2">
                                <span className="bg-zinc-100 text-zinc-600 text-[10px] px-2 py-1 rounded-md font-bold">{item.tag}</span>
                                {item.source === 'ai' && (
                                  <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] px-2 py-1 rounded-md font-bold flex items-center gap-1">
                                    <FileText size={10} /> 关联病历
                                  </span>
                                )}
                                <span className="text-[11px] font-bold text-zinc-400">效期至 {item.exp}</span>
                              </div>
                            </div>
                            {item.status === 'expired' && <div className="bg-zinc-100 text-zinc-500 border border-zinc-200 text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-sm">已过期</div>}
                            {item.status === 'warning' && <div className="bg-rose-50 text-rose-600 border border-rose-100 text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-sm animate-pulse"><AlertTriangle size={12} /> 库存告急</div>}
                          </div>
                          <div className="mt-4 bg-zinc-50/50 rounded-[16px] p-3.5 flex justify-between items-center border border-zinc-100">
                            <div>
                              <p className="text-[10px] font-bold text-zinc-400 mb-1 uppercase tracking-wider">当前剩余存量</p>
                              <p className={`font-black text-xl leading-none ${item.status === 'expired' ? 'text-zinc-400' : item.status === 'warning' ? 'text-rose-600' : 'text-zinc-800'}`}>
                                {item.stock.replace('剩余 ', '')} <span className="text-xs font-bold text-zinc-400 ml-1">/ {item.maxStock}</span>
                              </p>
                            </div>
                            {item.status === 'expired' ? (
                              <button className="text-zinc-500 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:bg-zinc-50 flex items-center gap-1.5"><Trash2 size={14} /> 清理丢弃</button>
                            ) : item.status === 'warning' ? (
                              <button className="text-white bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-2 rounded-xl text-xs font-bold shadow-[0_4px_12px_rgba(244,63,94,0.3)] hover:shadow-[0_6px_16px_rgba(244,63,94,0.4)] flex items-center gap-1.5 transition-all"><ShoppingCart size={14} /> 一键补药</button>
                            ) : (
                              <button className="text-zinc-700 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-xs font-bold hover:bg-zinc-50 shadow-sm flex items-center gap-1.5">更新余量</button>
                            )}
                          </div>
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* 4. 我的 */}
            {currentTab === 'mine' && (
              <div className="flex-1 overflow-y-auto pb-28">
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-950 pt-20 pb-10 px-8 text-white rounded-b-[48px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-[24px] flex items-center justify-center text-4xl border border-white/20 shadow-inner">{familyMembers[0].avatar}</div>
                    <div>
                      <h2 className="text-2xl font-black mb-1">杨秋龙</h2>
                      <p className="text-sm font-bold text-zinc-400 flex items-center gap-1.5"><ShieldAlert size={14}/> 健康守护 124 天</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4 mt-2">
                  {[{icon: HeartPulse, t: '健康档案 (过敏史)', c: 'text-rose-500', bg: 'bg-rose-50'}, {icon: Archive, t: '历史病历与处方', c: 'text-indigo-500', bg: 'bg-indigo-50'}, {icon: Settings, t: '通用设置', c: 'text-zinc-600', bg: 'bg-zinc-100'}].map((item, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-zinc-100 flex items-center gap-4 cursor-pointer hover:shadow-[0_12px_30px_rgba(0,0,0,0.05)] hover:-translate-y-0.5 transition-all">
                      <div className={`w-12 h-12 rounded-[16px] ${item.bg} flex items-center justify-center`}><item.icon size={22} className={item.c} /></div>
                      <span className="flex-1 font-bold text-zinc-800 text-base">{item.t}</span>
                      <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center"><ChevronRight size={18} className="text-zinc-400" /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ==================== 状态 2：AI扫描 ==================== */}
        {appState === 'scanning' && (
          <div className="flex flex-col items-center justify-center h-full bg-white z-50 absolute inset-0">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
              <ScanLine className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-emerald-600" size={32} />
            </div>
            <h2 className="text-lg font-semibold text-zinc-800 animate-pulse">正在解析处方与医嘱...</h2>
            <p className="text-sm text-zinc-500 mt-2">AI 正在为您匹配用药频次与拿药总量</p>
          </div>
        )}

        {/* ==================== 状态 3：核对编辑 (包含核心总量逻辑) ==================== */}
        {appState === 'verification' && (
          <div className="flex-1 overflow-y-auto pb-28 bg-zinc-50 animate-in fade-in z-40 absolute inset-0">
            <div className="bg-white sticky top-0 z-10 px-4 py-3 shadow-sm flex items-center justify-between">
              <h2 className="text-lg font-bold text-zinc-800">确认用药计划</h2>
              <button onClick={() => setAppState('normal')} className="text-zinc-400 p-1"><X size={24}/></button>
            </div>
            <div className="p-4 space-y-5">
              
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
                <h3 className="text-xs font-bold text-zinc-400 mb-3 uppercase tracking-wider">Step 1：为谁建立计划？</h3>
                <div className="flex items-center justify-between mb-4 bg-emerald-50/50 p-3 rounded-xl border border-emerald-50">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl bg-white w-12 h-12 rounded-full shadow-sm flex items-center justify-center">{verifyPatient.avatar}</span>
                    <div><p className="text-[10px] text-zinc-500">处方归属 / 用药人</p><p className="text-base font-black text-zinc-800">{verifyPatient.name}</p></div>
                  </div>
                  <button onClick={() => {
                    const nextPatient = familyMembers[(familyMembers.findIndex(m => m.id === verifyPatient.id) + 1) % familyMembers.length];
                    setVerifyPatient(nextPatient);
                    setPlanName(`${nextPatient.name} ${new Date().toLocaleDateString()} 的用药计划`);
                  }} className="text-xs bg-white border border-zinc-200 px-3 py-2 rounded-full text-emerald-600 font-bold shadow-sm hover:bg-emerald-50">切换家人</button>
                </div>
                
                <h3 className="text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">计划名称</h3>
                <input type="text" value={planName} onChange={(e) => setPlanName(e.target.value)} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500" />
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-zinc-400 px-1 uppercase tracking-wider">Step 2：核对药品、频次与总量</h3>
                {extractedMeds.map((med) => (
                  <div key={med.id} className={`bg-white rounded-2xl p-4 shadow-sm border transition-all ${med.warning ? 'border-rose-300 shadow-rose-100/50' : 'border-zinc-200'}`}>
                    <div className="flex justify-between items-start mb-3"><h4 className="font-bold text-zinc-900 text-[15px] pr-2 leading-tight">{med.name}</h4><span className="bg-zinc-100 text-zinc-600 text-[10px] px-2 py-1 rounded font-bold">{med.type}</span></div>
                    <div className="flex gap-2 mb-3"><span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md border border-emerald-100 font-medium">每次 {med.dose}</span>{med.part && <span className="text-xs bg-violet-50 text-violet-700 px-2 py-1 rounded-md border border-violet-100 font-medium">部位: {med.part}</span>}</div>
                    
                    {med.special && <div className={`text-xs p-2.5 rounded-xl mb-3 border ${med.warning ? 'bg-rose-50 text-rose-700 font-bold border-rose-100' : 'bg-zinc-50 text-zinc-600 border-zinc-100'}`}>医嘱：{med.special}</div>}
                    
                    {/* [核心升级] 强制核对“入库总量” */}
                    <div className="flex items-center justify-between bg-amber-50/50 px-3 py-2.5 rounded-xl mb-3 border border-amber-100/50">
                      <div>
                        <span className="block text-xs font-bold text-amber-800">本次拿药总量</span>
                        <span className="block text-[10px] text-amber-600/80 mt-0.5">将作为药箱的初始扣减基数</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-white border border-amber-200 rounded-lg overflow-hidden shadow-sm">
                          <button onClick={() => updateMedTotal(med.id, -1)} className="w-7 h-7 flex items-center justify-center font-bold text-amber-600 bg-amber-50 hover:bg-amber-100 transition-colors">-</button>
                          <span className="w-8 text-center text-sm font-black text-zinc-800">{med.totalQuantity}</span>
                          <button onClick={() => updateMedTotal(med.id, 1)} className="w-7 h-7 flex items-center justify-center font-bold text-amber-600 bg-amber-50 hover:bg-amber-100 transition-colors">+</button>
                        </div>
                        <span className="text-xs font-bold text-zinc-700">{med.totalUnit}</span>
                      </div>
                    </div>

                    <div className="border-t border-zinc-100 pt-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[11px] text-zinc-400 font-medium">执行频次配置</p>
                        <button onClick={() => setExpandedMedId(expandedMedId === med.id ? null : med.id)} className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{expandedMedId === med.id ? '收起配置' : '展开配置'}</button>
                      </div>
                      
                      {expandedMedId !== med.id ? (
                        <div className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex items-center justify-between">
                          <div className="flex items-center gap-2"><Calendar size={16} className={med.freqType === 'interval' ? 'text-amber-500' : 'text-emerald-500'} /><span className="font-bold text-sm text-zinc-800">{med.freqDisplay}</span></div>
                          <div className="flex items-center gap-2"><div className="flex gap-1">{med.times.slice(0, 2).map((t, i) => <span key={i} className="text-[10px] bg-white text-zinc-600 px-1.5 py-0.5 rounded shadow-sm border border-zinc-100">{t}</span>)}{med.times.length > 2 && <span className="text-[10px] text-zinc-400">...</span>}</div></div>
                        </div>
                      ) : (
                        <div className="space-y-4 bg-zinc-50 p-3 rounded-xl border border-zinc-200 mt-2">
                          {/* 1. 每次用量 */}
                          <div>
                            <h4 className="text-xs font-bold text-zinc-800 mb-2">每次用量</h4>
                            <div className="flex gap-2 mb-2">
                              {['片', '粒', '袋', '适量', '自定义'].map(unit => (
                                <button key={unit} onClick={() => updateMedConfig(med.id, 'doseUnit', unit)} className={`px-2 py-1 rounded-md text-xs font-bold border ${med.doseUnit === unit ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>{unit}</button>
                              ))}
                            </div>
                            {med.doseUnit !== '适量' && (
                              <div className="flex gap-2 items-center">
                                <input type="number" value={med.doseAmount} onChange={e => updateMedConfig(med.id, 'doseAmount', e.target.value)} className="w-20 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 text-center text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500" placeholder="数量" />
                                {med.doseUnit === '自定义' ? (
                                  <input type="text" value={med.customUnit} onChange={e => updateMedConfig(med.id, 'customUnit', e.target.value)} className="flex-1 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500" placeholder="单位" />
                                ) : (
                                  <span className="font-bold text-sm text-zinc-600">{med.doseUnit}</span>
                                )}
                              </div>
                            )}
                          </div>

                          {/* 2. 用药频次 */}
                          <div>
                            <h4 className="text-xs font-bold text-zinc-800 mb-2">用药频次</h4>
                            <div className="grid grid-cols-3 gap-2 mb-2">
                              <button onClick={() => updateMedConfig(med.id, 'freqType', 'daily')} className={`py-1.5 rounded-lg text-xs font-bold border ${med.freqType === 'daily' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>每天</button>
                              <button onClick={() => updateMedConfig(med.id, 'freqType', 'interval')} className={`py-1.5 rounded-lg text-xs font-bold border ${med.freqType === 'interval' ? 'bg-amber-50 border-amber-500 text-amber-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>隔天/周期</button>
                              <button onClick={() => updateMedConfig(med.id, 'freqType', 'prn')} className={`py-1.5 rounded-lg text-xs font-bold border ${med.freqType === 'prn' ? 'bg-violet-50 border-violet-500 text-violet-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>按需(PRN)</button>
                            </div>
                            {med.freqType === 'interval' && (
                              <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-zinc-200 mb-2">
                                <span className="text-zinc-700 font-bold text-xs">每隔几日服用</span>
                                <div className="flex items-center gap-2">
                                  <button onClick={() => updateMedConfig(med.id, 'interval', Math.max(1, med.interval - 1))} className="w-6 h-6 rounded-full bg-zinc-100 font-bold text-xs">-</button>
                                  <span className="font-bold text-sm w-4 text-center">{med.interval}</span>
                                  <button onClick={() => updateMedConfig(med.id, 'interval', med.interval + 1)} className="w-6 h-6 rounded-full bg-zinc-100 font-bold text-xs">+</button>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* 3. 服药时间 */}
                          {med.freqType !== 'prn' && (
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <h4 className="text-xs font-bold text-zinc-800">服药时间</h4>
                                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">每日 {med.times.length} 次</span>
                              </div>
                              <div className="space-y-2">
                                {med.times.map((time, idx) => (
                                  <div key={idx} className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-zinc-400 w-8">第{idx + 1}次</span>
                                    <input type="time" value={time} onChange={e => {
                                      const newTimes = [...med.times];
                                      newTimes[idx] = e.target.value;
                                      updateMedConfig(med.id, 'times', newTimes);
                                    }} className="flex-1 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500" />
                                    {med.times.length > 1 && (
                                      <button onClick={() => {
                                        const newTimes = med.times.filter((_, i) => i !== idx);
                                        updateMedConfig(med.id, 'times', newTimes);
                                      }} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-md"><Trash2 size={14}/></button>
                                    )}
                                  </div>
                                ))}
                              </div>
                              <div className="mt-2">
                                <p className="text-[10px] font-bold text-zinc-400 mb-1.5">常用时间快速添加</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {['08:00', '12:00', '18:00', '20:00', '22:00'].map(t => (
                                    <button key={t} onClick={() => {
                                      if (!med.times.includes(t)) {
                                        const newTimes = [...med.times, t].sort();
                                        updateMedConfig(med.id, 'times', newTimes);
                                      }
                                    }} className="px-2 py-1 rounded-md text-[10px] font-bold bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50 flex items-center gap-0.5"><Plus size={10}/> {t}</button>
                                  ))}
                                  <button onClick={() => {
                                    const newTimes = [...med.times, '08:00'].sort();
                                    updateMedConfig(med.id, 'times', newTimes);
                                  }} className="px-2 py-1 rounded-md text-[10px] font-bold bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50 flex items-center gap-0.5"><Plus size={10}/> 自定义</button>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 4. 服药时间性质 */}
                          <div>
                            <h4 className="text-xs font-bold text-zinc-800 mb-2">服药要求</h4>
                            <div className="flex flex-wrap gap-1.5">
                              {['饭前', '饭后', '随餐', '空腹', '睡前', '无特殊要求'].map(nature => (
                                <button key={nature} onClick={() => updateMedConfig(med.id, 'timingNature', nature)} className={`px-2 py-1 rounded-md text-[10px] font-bold border ${med.timingNature === nature ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>{nature}</button>
                              ))}
                            </div>
                          </div>

                          {/* 5. 计划时间 */}
                          <div>
                            <h4 className="text-xs font-bold text-zinc-800 mb-2">用药周期</h4>
                            <div className="flex gap-2 mb-2">
                              <button onClick={() => updateMedConfig(med.id, 'planType', 'long_term')} className={`flex-1 py-1.5 rounded-lg text-xs font-bold border ${med.planType === 'long_term' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>长期用药</button>
                              <button onClick={() => updateMedConfig(med.id, 'planType', 'custom_date')} className={`flex-1 py-1.5 rounded-lg text-xs font-bold border ${med.planType === 'custom_date' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-zinc-200 text-zinc-600'}`}>设定时间段</button>
                            </div>
                            {med.planType === 'custom_date' && (
                              <div className="flex items-center gap-2">
                                <input type="date" value={med.startDate} onChange={e => updateMedConfig(med.id, 'startDate', e.target.value)} className="flex-1 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 text-xs font-bold text-zinc-800 outline-none focus:border-emerald-500" />
                                <span className="text-zinc-400 font-bold text-xs">至</span>
                                <input type="date" value={med.endDate} onChange={e => updateMedConfig(med.id, 'endDate', e.target.value)} className="flex-1 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 text-xs font-bold text-zinc-800 outline-none focus:border-emerald-500" placeholder="结束日期" />
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <button onClick={() => setShowSelectDrugModal(true)} className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-2xl text-zinc-500 font-bold flex items-center justify-center gap-2 hover:bg-zinc-50 hover:border-emerald-300 hover:text-emerald-600 transition-colors">
                <Plus size={18} /> 添加药品
              </button>
            </div>
            <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-zinc-100 p-4 pb-8 z-20">
              <button onClick={handleGeneratePlan} className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_rgba(16,185,129,0.25)] flex justify-center items-center gap-2 active:scale-95 transition-transform">
                确认用药计划 <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ==================== 模态框：新增用药计划菜单 ==================== */}
        {showAddMenu && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-in fade-in" onClick={() => setShowAddMenu(false)}>
            <div className="bg-white w-full rounded-t-3xl pt-6 px-6 pb-12 shadow-2xl animate-in slide-in-from-bottom-full" onClick={e => e.stopPropagation()}>
              <h2 className="text-xl font-bold text-zinc-800 mb-6 text-center">新增用药计划</h2>
              <div className="space-y-4">
                <button onClick={handleScan} className="w-full bg-gradient-to-tr from-emerald-500 to-emerald-600 text-white p-4 rounded-2xl flex items-center gap-4 shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform">
                  <div className="bg-white/20 p-3 rounded-xl"><Camera size={24} className="text-white" /></div>
                  <div className="text-left">
                    <p className="font-bold text-lg">拍照识别病历</p>
                    <p className="text-emerald-100 text-xs mt-1">AI智能提取，一键生成计划</p>
                  </div>
                </button>
                <button onClick={handleManualPlan} className="w-full bg-zinc-50 border border-zinc-200 text-zinc-800 p-4 rounded-2xl flex items-center gap-4 active:scale-95 transition-transform">
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-zinc-100"><Edit3 size={24} className="text-zinc-600" /></div>
                  <div className="text-left">
                    <p className="font-bold text-lg">手动添加用药</p>
                    <p className="text-zinc-500 text-xs mt-1">手动输入药品和用量信息</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 模态框：选择或输入药品 ==================== */}
        {showSelectDrugModal && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full rounded-t-3xl pt-5 px-6 pb-12 shadow-2xl animate-in slide-in-from-bottom-full max-h-[80vh] flex flex-col">
              <div className="flex justify-between items-center mb-4 shrink-0">
                <h2 className="text-xl font-bold text-zinc-800">选择或输入药品</h2>
                <button onClick={() => setShowSelectDrugModal(false)} className="bg-zinc-100 p-2 rounded-full"><X size={20} className="text-zinc-600"/></button>
              </div>
              <div className="relative mb-4 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                <input 
                  type="text" 
                  value={drugSearchQuery} 
                  onChange={e => setDrugSearchQuery(e.target.value)} 
                  placeholder="搜索药箱或输入新药品名称..." 
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 no-scrollbar">
                {drugSearchQuery.trim() && !inventory.some(item => item.name === drugSearchQuery.trim()) && (
                  <button onClick={() => {
                    const newMed = {
                      id: Date.now(),
                      name: drugSearchQuery.trim(),
                      type: '口服',
                      doseAmount: '1',
                      doseUnit: '片',
                      customUnit: '',
                      freqType: 'daily',
                      interval: 1,
                      times: ['08:00'],
                      timingNature: '饭后',
                      planType: 'long_term',
                      startDate: new Date().toISOString().split('T')[0],
                      endDate: '',
                      totalQuantity: 1,
                      totalUnit: '盒',
                      isNewToInventory: true
                    };
                    setExtractedMeds([...extractedMeds, newMed]);
                    setExpandedMedId(newMed.id);
                    setShowSelectDrugModal(false);
                    setDrugSearchQuery('');
                  }} className="w-full text-left p-4 rounded-xl border border-emerald-200 bg-emerald-50 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-emerald-800">添加新药品: "{drugSearchQuery.trim()}"</p>
                      <p className="text-xs text-emerald-600 mt-0.5">将同时存入药箱</p>
                    </div>
                    <Plus size={18} className="text-emerald-600" />
                  </button>
                )}
                <p className="text-xs font-bold text-zinc-400 mb-2 mt-4">从药箱中选择</p>
                {inventory.filter(item => item.name.includes(drugSearchQuery)).map(item => (
                  <button key={item.id} onClick={() => {
                    const newMed = {
                      id: Date.now(),
                      name: item.name,
                      type: '口服',
                      doseAmount: '1',
                      doseUnit: '片',
                      customUnit: '',
                      freqType: 'daily',
                      interval: 1,
                      times: ['08:00'],
                      timingNature: '饭后',
                      planType: 'long_term',
                      startDate: new Date().toISOString().split('T')[0],
                      endDate: '',
                      totalQuantity: 1,
                      totalUnit: '盒',
                      isNewToInventory: false
                    };
                    setExtractedMeds([...extractedMeds, newMed]);
                    setExpandedMedId(newMed.id);
                    setShowSelectDrugModal(false);
                    setDrugSearchQuery('');
                  }} className="w-full text-left p-4 rounded-xl border border-zinc-200 bg-white flex items-center justify-between hover:border-emerald-300">
                    <div>
                      <p className="font-bold text-zinc-800">{item.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.stock}</p>
                    </div>
                    <ChevronRight size={18} className="text-zinc-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 模态框 2：手动入库登记 (保留原状) ==================== */}
        {showAddModal && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full rounded-t-3xl pt-5 px-6 pb-12 shadow-2xl animate-in slide-in-from-bottom-full">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-zinc-800">手动入库登记</h2>
                <button onClick={() => setShowAddModal(false)} className="bg-zinc-100 p-2 rounded-full text-zinc-500"><X size={20} /></button>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">药品名称</label>
                  <input type="text" placeholder="如：布洛芬混悬液" value={addForm.name} onChange={(e) => setAddForm({...addForm, name: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[15px] font-medium text-zinc-800 outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">归属用药人 (独立药箱)</label>
                  <div className="flex gap-2">
                    {familyMembers.map(m => (
                      <button key={m.id} onClick={() => setAddForm({...addForm, ownerId: m.id})} className={`flex-1 py-2 rounded-xl border-2 text-sm font-bold flex flex-col items-center justify-center transition-all ${addForm.ownerId === m.id ? `bg-${m.color}-50 border-${m.color}-500 text-${m.color}-700` : 'bg-white border-zinc-200 text-zinc-500'}`}>
                        <span className="text-xl mb-1">{m.avatar}</span> {m.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">初始总量 (建立扣减基数)</label>
                  <div className="flex items-center gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-200">
                    <div className="flex items-center bg-white border border-zinc-200 rounded-lg overflow-hidden flex-1 shadow-sm">
                      <button onClick={() => setAddForm({...addForm, quantity: Math.max(1, addForm.quantity - 1)})} className="w-10 h-10 flex items-center justify-center font-bold text-zinc-500 bg-zinc-50 hover:bg-zinc-100 transition-colors">-</button>
                      <div className="flex-1 text-center font-bold text-lg">{addForm.quantity}</div>
                      <button onClick={() => setAddForm({...addForm, quantity: addForm.quantity + 1})} className="w-10 h-10 flex items-center justify-center font-bold text-zinc-500 bg-zinc-50 hover:bg-zinc-100 transition-colors">+</button>
                    </div>
                    <select value={addForm.unit} onChange={(e) => setAddForm({...addForm, unit: e.target.value})} className="bg-white border border-zinc-200 font-bold text-zinc-700 h-10 px-3 rounded-lg outline-none shadow-sm">
                      <option value="盒">盒</option><option value="瓶">瓶</option><option value="支">支</option><option value="袋">袋</option><option value="片">片</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">有效期至</label>
                    <input type="month" value={addForm.exp} onChange={(e) => setAddForm({...addForm, exp: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:border-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">药品标签</label>
                    <select value={addForm.tag} onChange={(e) => setAddForm({...addForm, tag: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:border-emerald-500">
                      <option value="日常备药">日常备药</option><option value="退烧急用">退烧急用</option><option value="外涂药膏">外涂药膏</option><option value="慢病药">慢病药</option>
                    </select>
                  </div>
                </div>
              </div>
              <button onClick={handleSaveMedicine} className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_rgba(16,185,129,0.25)] mt-8 flex justify-center items-center gap-2 active:scale-95 transition-transform"><Plus size={18} /> 确认添加至药箱</button>
            </div>
          </div>
        )}

        {/* 添加成员弹窗 */}
      {showAddMemberModal && (
        <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-300">
          <div className="bg-white w-full sm:w-[400px] sm:rounded-[32px] rounded-t-[32px] p-6 pb-10 shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-zinc-900">添加家庭成员</h3>
              <button onClick={() => setShowAddMemberModal(false)} className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-200 transition-colors"><X size={18} /></button>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-zinc-500 mb-2">称呼</label>
                <input type="text" value={newMemberForm.name} onChange={(e) => setNewMemberForm({...newMemberForm, name: e.target.value})} placeholder="如：妈妈、宝宝" className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-500 mb-2">年龄</label>
                  <input type="number" value={newMemberForm.age} onChange={(e) => setNewMemberForm({...newMemberForm, age: e.target.value})} placeholder="岁" className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 mb-2">性别</label>
                  <select value={newMemberForm.gender} onChange={(e) => setNewMemberForm({...newMemberForm, gender: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5 text-sm font-bold text-zinc-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all appearance-none">
                    <option>男</option>
                    <option>女</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 mb-2">选择头像</label>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {['👨', '👩', '👴', '👵', '👦', '👧', '👶', '🧑'].map((emoji, i) => (
                    <button key={i} onClick={() => setNewMemberForm({...newMemberForm, avatar: emoji})} className={`w-12 h-12 shrink-0 rounded-xl text-2xl flex items-center justify-center transition-all ${newMemberForm.avatar === emoji ? 'bg-emerald-100 border-2 border-emerald-500 shadow-sm' : 'bg-zinc-50 border-2 border-transparent hover:bg-zinc-100'}`}>
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              
              <button onClick={handleAddMember} className="w-full py-4 bg-gradient-to-tr from-emerald-500 to-emerald-600 text-white rounded-2xl font-bold text-base shadow-[0_8px_20px_rgba(16,185,129,0.25)] hover:shadow-[0_12px_25px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all mt-4">
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 底部主导航栏 ==================== */}
        {appState === 'normal' && !selectedMemberId && (
          <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur-xl border-t border-zinc-100 pb-safe pt-2 px-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-30">
            <div className="flex justify-between items-center pb-4 pt-2">
              <button onClick={() => setCurrentTab('home')} className={`flex flex-col items-center gap-1.5 transition-colors ${currentTab === 'home' ? 'text-zinc-900' : 'text-zinc-400'}`}><Home size={24} className={currentTab === 'home' ? 'fill-zinc-900' : ''} /><span className="text-[10px] font-bold">日程</span></button>
              <button onClick={() => setCurrentTab('family')} className={`flex flex-col items-center gap-1.5 transition-colors ${currentTab === 'family' ? 'text-zinc-900' : 'text-zinc-400'}`}><Users size={24} className={currentTab === 'family' ? 'fill-zinc-900' : ''} /><span className="text-[10px] font-bold">家人</span></button>
              
              <div className="relative -top-8 flex justify-center">
                <button onClick={() => setShowAddMenu(true)} className="bg-gradient-to-tr from-zinc-800 to-zinc-950 text-white rounded-full p-4 shadow-[0_8px_30px_rgba(0,0,0,0.2)] transform active:scale-95 border-[6px] border-white flex flex-col items-center justify-center transition-transform hover:scale-105"><Plus size={28} strokeWidth={3} /></button>
              </div>
              
              <button onClick={() => setCurrentTab('box')} className={`flex flex-col items-center gap-1.5 transition-colors ${currentTab === 'box' ? 'text-zinc-900' : 'text-zinc-400'}`}><Archive size={24} className={currentTab === 'box' ? 'fill-zinc-900' : ''}/><span className="text-[10px] font-bold">药箱</span></button>
              <button onClick={() => setCurrentTab('mine')} className={`flex flex-col items-center gap-1.5 transition-colors ${currentTab === 'mine' ? 'text-zinc-900' : 'text-zinc-400'}`}><User size={24} className={currentTab === 'mine' ? 'fill-zinc-900' : ''} /><span className="text-[10px] font-bold">我的</span></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}