"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";
import ThemeProvider from "@/components/layout/ThemeProvider";
import BottomNav from "@/components/layout/BottomNav";
import TodayView from "@/components/features/TodayView";
import TasksView from "@/components/features/TasksView";
import MoodView from "@/components/features/MoodView";
import PlannerView from "@/components/features/PlannerView";
import ProfileView from "@/components/features/ProfileView";
import TaskModal from "@/components/ui/TaskModal";
import MoodModal from "@/components/ui/MoodModal";

const VIEWS = {
  today:   TodayView,
  tasks:   TasksView,
  mood:    MoodView,
  planner: PlannerView,
  profile: ProfileView,
};

export default function App() {
  const activeTab = useAppStore((s) => s.activeTab);
  const ActiveView = VIEWS[activeTab];

  return (
    <ThemeProvider>
      <div className="fixed inset-0 -z-10" style={{ background: "var(--surface)" }} />
      <div className="fixed inset-0 -z-10 bg-mesh" />

      <div className="flex flex-col h-screen max-w-lg mx-auto relative">
        <div className="flex-1 overflow-hidden" style={{ paddingBottom: "68px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="h-full"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ActiveView />
            </motion.div>
          </AnimatePresence>
        </div>

        <BottomNav />
        <TaskModal />
        <MoodModal />
      </div>
    </ThemeProvider>
  );
}
