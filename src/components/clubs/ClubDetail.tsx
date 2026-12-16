import Button from '../ui/Button';
import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, BookOpen, Settings, Crown, Shield, UserMinus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import LeagueBadge from '../leagues/LeagueBadge';
import { LeagueTier } from '../leagues/LeagueBadge';
import { safeGet, safeSet } from '../../utils/storage';
import { useToast } from '../ui/useToast';

interface ClubPost {
  id: string;
  clubId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

const POSTS_KEY = 'linguaread_club_posts';

interface ClubMember {
  id: string;
  name: string;
  avatar: string;
  role: 'owner' | 'admin' | 'member';
  xp: number;
  tier: LeagueTier;
  joinedAt: string;
}

interface ClubData {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  memberCount: number;
  postCount: number;
  category: string;
  rules: string[];
  members: ClubMember[];
  isJoined: boolean;
}

interface ClubDetailProps {
  club: ClubData;
  onJoin: () => void;
  onLeave: () => void;
}

const roleConfig = {
  owner: { label: '群主', icon: Crown, color: 'text-yellow-500' },
  admin: { label: '管理员', icon: Shield, color: 'text-indigo-500' },
  member: { label: '成员', icon: null, color: 'text-gray-500' },
};

const ClubDetail: React.FC<ClubDetailProps> = ({ club, onJoin, onLeave }) => {
  const { darkMode } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'feed' | 'members' | 'rules'>('feed');
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [postText, setPostText] = useState('');
  const composerTitleId = useId();
  const leaveTitleId = useId();
  const composerDialog = useDialogFocus<HTMLFormElement>(showComposer, () => setShowComposer(false), {
    labelledBy: composerTitleId,
  });
  const leaveDialog = useDialogFocus(showLeaveConfirm, () => setShowLeaveConfirm(false), {
    role: 'alertdialog',
    labelledBy: leaveTitleId,
  });
  const [posts, setPosts] = useState<ClubPost[]>(() =>
    safeGet<ClubPost[]>(POSTS_KEY, []).filter((post) => post.clubId === club.id)
  );

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const content = postText.trim();
    if (!content) return;
    try {
      const newPost: ClubPost = {
        id: `post-${Date.now()}`,
        clubId: club.id,
        authorName: 'You',
        content,
        createdAt: new Date().toISOString(),
      };
      const allPosts = safeGet<ClubPost[]>(POSTS_KEY, []);
      allPosts.push(newPost);
      safeSet(POSTS_KEY, allPosts);
      setPosts((prev) => [...prev, newPost]);
      setPostText('');
      setShowComposer(false);
      setActiveTab('feed');
      toast({ description: 'Posted to the club', variant: 'success' });
    } catch {
      toast({ description: 'Could not post. Please try again.', variant: 'error' });
    }
  };

  const tabs = [
    { id: 'feed' as const, label: '动态', icon: BookOpen },
    { id: 'members' as const, label: '成员', icon: Users },
    { id: 'rules' as const, label: '规则', icon: Settings },
  ];

  const sortedMembers = [...club.members].sort((a, b) => {
    const roleOrder = { owner: 0, admin: 1, member: 2 };
    return roleOrder[a.role] - roleOrder[b.role] || b.xp - a.xp;
  });

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={club.coverImage}
          alt={club.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="192"><rect width="400" height="192" fill="%236366f1"/><text x="200" y="100" text-anchor="middle" fill="white" font-size="24">${club.name}</text></svg>`
            )}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Button variant="ghost" size="sm"
          onClick={() => navigate(-1)}
          aria-label="返回"
          className="absolute top-4 left-4 p-2 rounded-xl bg-black/30 text-white"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Button>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl font-bold text-white mb-1">{club.name}</h1>
          <div className="flex items-center gap-3 text-white/85 text-sm">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" aria-hidden="true" />
              {club.memberCount} 成员
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              {club.postCount} 帖子
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
          {club.description}
        </p>

        {club.isJoined ? (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm"
              onClick={() => setShowComposer(true)}
              className="flex-1 py-2.5 rounded-xl bg-indigo-500 text-white dark:text-white font-medium text-sm hover:bg-indigo-600"
            >
              发帖
            </Button>
            <Button variant="outline" size="sm"
              onClick={() => setShowLeaveConfirm(true)}
              aria-label="退出俱乐部"
              className={`px-4 py-2.5 rounded-xl border text-sm font-medium ${
                darkMode
                  ? 'border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-800'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <UserMinus className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <Button variant="ghost" size="sm"
            onClick={onJoin}
            className="w-full py-2.5 rounded-xl bg-indigo-500 text-white font-medium text-sm"
          >
            加入俱乐部          </Button>
        )}
      </div>

      <div className={`flex border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <Button variant="outline" size="sm"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-500'
                  : darkMode
                    ? 'border-transparent text-gray-600 dark:text-gray-300'
                    : 'border-transparent text-gray-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      <div className="px-4 py-4">
        {activeTab === 'members' && (
          <div className="space-y-2">
            {sortedMembers.map((member, index) => {
              const role = roleConfig[member.role];
              const RoleIcon = role.icon;
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                        `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%236366f1"/><text x="20" y="26" text-anchor="middle" fill="white" font-size="18">${member.name[0]}</text></svg>`
                      )}`;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium truncate ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>
                        {member.name}
                      </span>
                      {RoleIcon && <RoleIcon className={`w-3 h-3 ${role.color}`} />}
                      <span className={`text-xs ${role.color}`}>{role.label}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <LeagueBadge tier={member.tier} size="sm" animate={false} />
                      <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                        {member.xp.toLocaleString()} XP
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="space-y-2">
            {club.rules.map((rule, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-indigo-500 font-bold text-sm">{index + 1}.</span>
                  <span className={`text-sm ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
                    {rule}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'feed' && (
          posts.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className={`w-12 h-12 mx-auto mb-2 ${darkMode ? 'text-gray-600' : 'text-gray-600 dark:text-gray-300'}`} />
              <p className={`text-sm ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                暂无动态            </p>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div key={post.id} className={`p-3 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{post.authorName}</span>
                    <span className={`text-[10px] ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                      {new Date(post.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className={`text-sm whitespace-pre-wrap ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>{post.content}</p>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {showComposer && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowComposer(false)} aria-hidden="true" />
          <form
            ref={composerDialog.ref}
            {...composerDialog.dialogProps}
            onSubmit={handlePostSubmit}
            className={`fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-md rounded-card p-5 outline-none ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <h3 id={composerTitleId} className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>发布动态</h3>
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="分享你的学习心得..."
              aria-label="动态内容"
              rows={4}
              className={`w-full p-3 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'
              }`}
            />
            <div className="flex gap-2 mt-3">
              <Button variant="ghost" size="sm"
                type="button"
                onClick={() => setShowComposer(false)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium ${
                  darkMode ? 'bg-gray-700 text-white dark:text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                取消
              </Button>
              <Button variant="ghost" size="sm"
                type="submit"
                disabled={!postText.trim()}
                className="flex-1 py-2 rounded-xl bg-indigo-500 text-white dark:text-white text-sm font-medium disabled:opacity-50"
              >
                发布
              </Button>
            </div>
          </form>
        </>
      )}

      {showLeaveConfirm && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowLeaveConfirm(false)} aria-hidden="true" />
          <div
            ref={leaveDialog.ref}
            {...leaveDialog.dialogProps}
            className={`fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 rounded-card p-6 outline-none ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <h3 id={leaveTitleId} className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              确认退出？
            </h3>
            <p className={`text-sm mb-4 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
              退出后将无法查看俱乐部内容
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm"
                onClick={() => setShowLeaveConfirm(false)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium ${
                  darkMode ? 'bg-gray-700 text-white dark:text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                取消
              </Button>
              <Button variant="ghost" size="sm"
                onClick={() => { onLeave(); setShowLeaveConfirm(false); }}
                className="flex-1 py-2 rounded-xl bg-red-500 text-white dark:text-white text-sm font-medium"
              >
                退出              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ClubDetail;

