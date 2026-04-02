import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy,
  serverTimestamp,
  getDocFromServer,
  setDoc
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User
} from 'firebase/auth';
import { db, auth } from '../firebase';
import { Plus, Edit2, Trash2, LogOut, Save, X, Image as ImageIcon, Instagram, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface Project {
  id: string;
  title: string;
  category: 'sculpture' | 'architecture' | 'interior';
  imageUrl: string;
  description: string;
  year: string;
  order?: number;
}

interface SocialSettings {
  instagram: string;
  kakao: string;
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [socialSettings, setSocialSettings] = useState<SocialSettings>({ instagram: '', kakao: '' });
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    category: 'sculpture',
    imageUrl: '',
    description: '',
    year: new Date().getFullYear().toString(),
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [settingsSaving, setSettingsSaving] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    const q = query(collection(db, 'projects'), orderBy('year', 'desc'));
    const unsubscribeProjects = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[];
      setProjects(projectsData);
    }, (err) => {
      console.error("Firestore Error:", err);
      setError("데이터를 불러오는 중 오류가 발생했습니다. 권한을 확인해주세요.");
    });

    const unsubscribeSettings = onSnapshot(doc(db, 'settings', 'social'), (doc) => {
      if (doc.exists()) {
        setSocialSettings(doc.data() as SocialSettings);
      }
    });

    // Test connection
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (err) {
        if (err instanceof Error && err.message.includes('the client is offline')) {
          console.error("Firebase configuration error: client is offline.");
        }
      }
    };
    testConnection();

    return () => {
      unsubscribeAuth();
      unsubscribeProjects();
      unsubscribeSettings();
    };
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login Error:", err);
      setError("로그인에 실패했습니다.");
    }
  };

  const handleLogout = () => signOut(auth);

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'social'), socialSettings);
      alert('소셜 링크가 저장되었습니다.');
    } catch (err) {
      console.error("Settings Save Error:", err);
      setError("소셜 링크 저장에 실패했습니다.");
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const data = {
        ...formData,
        updatedAt: serverTimestamp(),
      };

      if (isEditing) {
        await updateDoc(doc(db, 'projects', isEditing), data);
      } else {
        await addDoc(collection(db, 'projects'), {
          ...data,
          createdAt: serverTimestamp(),
        });
      }

      setFormData({
        title: '',
        category: 'sculpture',
        imageUrl: '',
        description: '',
        year: new Date().getFullYear().toString(),
      });
      setIsEditing(null);
    } catch (err) {
      console.error("Save Error:", err);
      setError("저장에 실패했습니다. 관리자 권한이 있는지 확인해주세요.");
    }
  };

  const handleEdit = (project: Project) => {
    setFormData(project);
    setIsEditing(project.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("정말로 이 프로젝트를 삭제하시겠습니까?")) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      console.error("Delete Error:", err);
      setError("삭제에 실패했습니다.");
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center text-gold">
      로딩 중...
    </div>
  );

  if (!user) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <div className="glass-card p-12 text-center max-w-md w-full">
        <h1 className="text-3xl font-serif font-bold text-white mb-8">관리자 로그인</h1>
        <p className="text-white/60 mb-8 font-light">
          제일금속 포트폴리오 관리를 위해 로그인해주세요.
        </p>
        <button
          onClick={handleLogin}
          className="w-full py-4 bg-gold text-black font-bold rounded-sm hover:bg-gold-light transition-all flex items-center justify-center gap-3"
        >
          <ImageIcon className="w-5 h-5" />
          Google로 로그인
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-serif font-bold text-gold">포트폴리오 관리</h1>
            <p className="text-white/40 text-sm mt-2">{user.email}님 환영합니다.</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            로그아웃
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-sm mb-8 text-sm">
            {error}
          </div>
        )}

        {/* Social Settings Section */}
        <div className="glass-card p-8 mb-12">
          <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
            <Instagram className="w-5 h-5 text-gold" />
            소셜 미디어 설정
          </h2>
          <form onSubmit={handleSettingsSubmit} className="grid md:grid-cols-2 gap-6 items-end">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                <Instagram className="w-3 h-3" /> 인스타그램 URL
              </label>
              <input
                type="url"
                value={socialSettings.instagram}
                onChange={e => setSocialSettings({ ...socialSettings, instagram: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                placeholder="https://instagram.com/yourprofile"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                <MessageCircle className="w-3 h-3" /> 카카오톡 URL
              </label>
              <input
                type="url"
                value={socialSettings.kakao}
                onChange={e => setSocialSettings({ ...socialSettings, kakao: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                placeholder="https://open.kakao.com/..."
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={settingsSaving}
                className="px-8 py-3 bg-gold text-black font-bold rounded-sm hover:bg-gold-light transition-all disabled:opacity-50"
              >
                {settingsSaving ? '저장 중...' : '소셜 링크 저장'}
              </button>
            </div>
          </form>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="glass-card p-8 sticky top-24">
              <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                {isEditing ? <Edit2 className="w-5 h-5 text-gold" /> : <Plus className="w-5 h-5 text-gold" />}
                {isEditing ? '프로젝트 수정' : '새 프로젝트 추가'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">제목</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                    placeholder="프로젝트 제목"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">카테고리</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none appearance-none"
                  >
                    <option value="sculpture" className="bg-zinc-900">조형물</option>
                    <option value="architecture" className="bg-zinc-900">건축구조</option>
                    <option value="interior" className="bg-zinc-900">인테리어</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">이미지 URL</label>
                  <input
                    required
                    type="url"
                    value={formData.imageUrl}
                    onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">제작 연도</label>
                  <input
                    required
                    type="text"
                    value={formData.year}
                    onChange={e => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                    placeholder="2024"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">설명</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white focus:border-gold outline-none"
                    placeholder="상세 설명"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gold text-black font-bold rounded-sm hover:bg-gold-light transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isEditing ? '수정 완료' : '추가하기'}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(null);
                        setFormData({
                          title: '',
                          category: 'sculpture',
                          imageUrl: '',
                          description: '',
                          year: new Date().getFullYear().toString(),
                        });
                      }}
                      className="px-4 py-3 border border-white/10 text-white rounded-sm hover:bg-white/5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-serif font-bold mb-6">프로젝트 목록 ({projects.length})</h2>
            {projects.map((project) => (
              <div key={project.id} className="glass-card p-4 flex gap-6 items-center group">
                <div className="w-24 h-24 rounded-sm overflow-hidden shrink-0">
                  <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">{project.category}</span>
                    <span className="text-[10px] text-white/30">•</span>
                    <span className="text-[10px] text-white/30">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-serif font-bold truncate">{project.title}</h3>
                  <p className="text-sm text-white/40 line-clamp-1 font-light">{project.description}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(project)}
                    className="p-2 text-white/60 hover:text-gold transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 text-white/60 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
            {projects.length === 0 && (
              <div className="text-center py-24 text-white/20 font-light border border-dashed border-white/10 rounded-sm">
                등록된 프로젝트가 없습니다.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
