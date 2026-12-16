import Button from '../ui/Button';
import { useState, useCallback, useId } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import {
  Users,
  Plus,
  Search,
  Crown,
  Trophy,
  Activity,
  UserPlus,
  ChevronRight,
  X,
} from 'lucide-react';

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  maxMembers: number;
  challengeTitle: string;
  challengeProgress: number;
  challengeTarget: number;
  createdAt: string;
  isJoined: boolean;
}

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  isLeader: boolean;
}

const MOCK_GROUPS: StudyGroup[] = [
  {
    id: 'g1',
    name: 'English Literature Club',
    description: 'Discuss classic English literature together',
    memberCount: 24,
    maxMembers: 30,
    challengeTitle: 'Read 5 novels this month',
    challengeProgress: 3,
    challengeTarget: 5,
    createdAt: '2024-01-15',
    isJoined: true,
  },
  {
    id: 'g2',
    name: 'Daily Vocabulary Warriors',
    description: 'Learn 10 new words every day',
    memberCount: 56,
    maxMembers: 100,
    challengeTitle: '30-day vocabulary challenge',
    challengeProgress: 18,
    challengeTarget: 30,
    createdAt: '2024-02-01',
    isJoined: false,
  },
  {
    id: 'g3',
    name: 'News Reading Circle',
    description: 'Read and discuss daily news articles',
    memberCount: 18,
    maxMembers: 25,
    challengeTitle: 'Read 20 news articles',
    challengeProgress: 12,
    challengeTarget: 20,
    createdAt: '2024-03-10',
    isJoined: false,
  },
];

const MOCK_MEMBERS: GroupMember[] = [
  { id: 'm1', name: 'Alice Chen', avatar: 'A', xp: 2450, streak: 15, isLeader: true },
  { id: 'm2', name: 'Bob Wang', avatar: 'B', xp: 2100, streak: 12, isLeader: false },
  { id: 'm3', name: 'Carol Li', avatar: 'C', xp: 1800, streak: 8, isLeader: false },
  { id: 'm4', name: 'David Zhang', avatar: 'D', xp: 1650, streak: 6, isLeader: false },
  { id: 'm5', name: 'Eve Liu', avatar: 'E', xp: 1400, streak: 4, isLeader: false },
];

const ACTIVITY_FEED = [
  { user: 'Alice Chen', action: 'completed challenge', time: '2h ago', icon: Trophy },
  { user: 'Bob Wang', action: 'joined the group', time: '5h ago', icon: UserPlus },
  { user: 'Carol Li', action: 'read 3 articles', time: '1d ago', icon: Activity },
  { user: 'David Zhang', action: 'earned 50 XP', time: '2d ago', icon: Crown },
];

export default function StudyGroupsWidget() {
  const { t } = useTranslation();
  const [groups, setGroups] = useState(MOCK_GROUPS);
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDescription, setNewGroupDescription] = useState('');
  const nameInputId = useId();
  const descriptionInputId = useId();
  const detailTitleId = useId();
  const createTitleId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const detailDialog = useDialogFocus(selectedGroup !== null, () => setSelectedGroup(null), {
    labelledBy: detailTitleId,
  });
  const createDialog = useDialogFocus(showCreateModal, () => setShowCreateModal(false), {
    labelledBy: createTitleId,
  });

  const filteredGroups = groups.filter(
    (g) => g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleJoinGroup = useCallback((groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const isJoined = !group.isJoined;
    const updated: StudyGroup = {
      ...group,
      isJoined,
      memberCount: Math.max(0, group.memberCount + (isJoined ? 1 : -1)),
    };
    setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
    setSelectedGroup((prev) => (prev?.id === groupId ? updated : prev));
  }, [groups]);

  const handleCreateGroup = useCallback(() => {
    const name = newGroupName.trim();
    if (!name) return;
    setGroups((prev) => [{
      id: `g_${Date.now()}`,
      name,
      description: newGroupDescription.trim(),
      memberCount: 1,
      maxMembers: 50,
      challengeTitle: 'No challenge yet',
      challengeProgress: 0,
      challengeTarget: 1,
      createdAt: new Date().toISOString().slice(0, 10),
      isJoined: true,
    }, ...prev]);
    setNewGroupName('');
    setNewGroupDescription('');
    setShowCreateModal(false);
  }, [newGroupName, newGroupDescription]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t('socialWidgets.studyGroups.title', 'Study Groups')}</h2>
        </div>
        <Button variant="ghost" size="sm"
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white dark:text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-gray-300" />
        <input
          type="text"
          placeholder={t('socialWidgets.studyGroups.searchPlaceholder', 'Search groups...')}
          aria-label={t('socialWidgets.studyGroups.searchPlaceholder', 'Search groups...')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white"
        />
      </div>

      {/* Groups List */}
      <div className="space-y-3">
        {filteredGroups.map((group) => (
          <motion.div
            key={group.id}
            layout={!prefersReducedMotion}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            onClick={() => setSelectedGroup(group)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelectedGroup(group);
              }
            }}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600/50 hover:shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {group.name}
                  </h3>
                  {group.isJoined && (
                    <span className="px-1.5 py-0.5 text-[10px] font-medium bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded">
                      Joined
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5 truncate">
                  {group.description}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300 dark:text-gray-600 shrink-0 mt-1" />
            </div>

            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {group.memberCount}/{group.maxMembers}
              </span>
              <span className="flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-500" />
                {group.challengeProgress}/{group.challengeTarget}
              </span>
            </div>

            {/* Challenge Progress */}
            <div className="mt-2">
              <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                  style={{ width: `${(group.challengeProgress / group.challengeTarget) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Group Detail Modal */}
      <AnimatePresence>
        {selectedGroup && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelectedGroup(null)}
              aria-hidden="true"
            />
            <motion.div
              ref={detailDialog.ref}
              {...detailDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-card shadow-xl overflow-hidden max-h-[80vh] flex flex-col outline-none"
            >
              {/* Modal Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 id={detailTitleId} className="text-lg font-semibold text-gray-900 dark:text-white">
                    {selectedGroup.name}
                  </h3>
                  <Button variant="ghost" size="sm"
                    onClick={() => setSelectedGroup(null)}
                    aria-label={t('socialWidgets.studyGroups.closeDetail', 'Close study group details')}
                    className="p-1 text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                  {selectedGroup.description}
                </p>
              </div>

              {/* Members */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Members
                </h4>
                <div className="space-y-2">
                  {MOCK_MEMBERS.map((member) => (
                    <div key={member.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 flex items-center justify-center text-xs font-bold text-white">
                        {member.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                            {member.name}
                          </span>
                          {member.isLeader && (
                            <Crown className="w-3 h-3 text-amber-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-gray-600 dark:text-gray-300">
                          <span>{member.xp} XP</span>
                          <span>·</span>
                          <span>{member.streak} day streak</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Feed */}
              <div className="p-4 flex-1 overflow-y-auto">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Recent Activity
                </h4>
                <div className="space-y-2">
                  {ACTIVITY_FEED.map((activity, i) => (
                    <div key={i} className="flex items-center gap-3 py-2">
                      <activity.icon className="w-4 h-4 text-indigo-500 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-600 dark:text-gray-300">
                          <span className="font-medium">{activity.user}</span>{' '}
                          {activity.action}
                        </p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                {selectedGroup.isJoined ? (
                  <Button variant="ghost" size="sm"
                    onClick={() => toggleJoinGroup(selectedGroup.id)}
                    className="w-full px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Leave Group
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm"
                    onClick={() => toggleJoinGroup(selectedGroup.id)}
                    className="w-full px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-colors"
                  >
                    Join Group
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Modal Placeholder */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowCreateModal(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={createDialog.ref}
              {...createDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-card p-6 shadow-xl outline-none"
            >
              <h3 id={createTitleId} className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {t('socialWidgets.studyGroups.createTitle', 'Create Study Group')}
              </h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    {t('socialWidgets.studyGroups.groupName', 'Group Name')}
                  </label>
                  <input
                    id={nameInputId}
                    type="text"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    placeholder={t('socialWidgets.studyGroups.namePlaceholder', 'Enter group name...')}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label htmlFor={descriptionInputId} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    {t('socialWidgets.studyGroups.description', 'Description')}
                  </label>
                  <textarea
                    id={descriptionInputId}
                    value={newGroupDescription}
                    onChange={(e) => setNewGroupDescription(e.target.value)}
                    placeholder={t('socialWidgets.studyGroups.descPlaceholder', 'Describe your group...')}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" size="sm"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {t('common.cancel', 'Cancel')}
                  </Button>
                  <Button variant="ghost" size="sm"
                    onClick={handleCreateGroup}
                    disabled={!newGroupName.trim()}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 rounded-xl transition-colors"
                  >
                    {t('socialWidgets.studyGroups.create', 'Create')}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
