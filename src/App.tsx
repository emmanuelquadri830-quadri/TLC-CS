/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  BrainCircuit, 
  Target, 
  Zap, 
  Search, 
  Bell, 
  User, 
  ChevronRight, 
  ArrowRight,
  Sparkles,
  Database,
  Cpu,
  LineChart,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-primary/5 text-primary" 
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    )}
  >
    <Icon className={cn("w-5 h-5 transition-transform duration-200", active ? "scale-110" : "group-hover:scale-110")} />
    <span className="text-sm font-medium">{label}</span>
    {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
  </button>
);

const FlowNode = ({ icon: Icon, title, description, active = false, delay = 0 }: { icon: any, title: string, description: string, active?: boolean, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className={cn(
      "relative z-10 flex flex-col items-center p-6 rounded-3xl border bg-card text-center w-64 shadow-sm transition-all duration-300",
      active ? "border-primary/40 ring-4 ring-primary/5" : "border-border"
    )}
  >
    <div className={cn(
      "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300",
      active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
    )}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="font-semibold text-sm mb-1">{title}</h3>
    <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

const FlowLine = ({ delay = 0 }: { delay?: number }) => (
  <div className="relative flex-1 h-px bg-border min-w-[40px] mx-2">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ delay, duration: 1, ease: "easeInOut" }}
      className="absolute inset-0 bg-primary/30"
    />
    <motion.div
      initial={{ left: 0 }}
      animate={{ left: "100%" }}
      transition={{ delay, duration: 2, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.5)]"
    />
  </div>
);

const ModuleCard = ({ title, category, progress, icon: Icon, color }: { title: string, category: string, progress: number, icon: any, color: string }) => (
  <Card className="group hover:shadow-md transition-all duration-300 border-border/50 overflow-hidden">
    <CardContent className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-xl", color)}>
          <Icon className="w-5 h-5" />
        </div>
        <Badge variant="secondary" className="bg-muted/50 text-[10px] font-medium uppercase tracking-wider">
          {category}
        </Badge>
      </div>
      <h4 className="font-semibold text-sm mb-4 group-hover:text-primary transition-colors">{title}</h4>
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>
    </CardContent>
  </Card>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-foreground font-sans selection:bg-primary/10">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-white flex flex-col p-6 gap-8">
        <div className="flex items-center gap-2.5 px-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">the learning company</span>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")} 
          />
          <SidebarItem 
            icon={BookOpen} 
            label="Learning Path" 
            active={activeTab === "path"} 
            onClick={() => setActiveTab("path")} 
          />
          <SidebarItem 
            icon={BrainCircuit} 
            label="AI Tutor" 
            active={activeTab === "tutor"} 
            onClick={() => setActiveTab("tutor")} 
          />
          <SidebarItem 
            icon={Target} 
            label="Goals" 
            active={activeTab === "goals"} 
            onClick={() => setActiveTab("goals")} 
          />
          <SidebarItem 
            icon={LineChart} 
            label="Analytics" 
            active={activeTab === "analytics"} 
            onClick={() => setActiveTab("analytics")} 
          />
        </nav>

        <div className="mt-auto p-4 rounded-2xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Pro Plan</span>
          </div>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
            Unlock advanced AI insights and personalized mentorship.
          </p>
          <Button size="sm" className="w-full text-xs h-8 rounded-lg">Upgrade Now</Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-bottom border-border bg-white/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search modules, concepts, or resources..." 
                className="w-full bg-muted/50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-white" />
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none mb-1">Alex Rivera</p>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Level 12 Learner</p>
              </div>
              <Avatar className="w-9 h-9 border-2 border-primary/10">
                <AvatarImage src="https://picsum.photos/seed/alex/100/100" />
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <ScrollArea className="flex-1">
          <div className="p-8 max-w-7xl mx-auto space-y-10">
            
            {/* Welcome Section */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Alex</h1>
                <p className="text-muted-foreground text-sm">Your AI-personalized learning journey is 64% complete for this week.</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="rounded-xl text-xs h-10 px-5">View Curriculum</Button>
                <Button className="rounded-xl text-xs h-10 px-5 gap-2">
                  <Zap className="w-3.5 h-3.5" />
                  Resume Learning
                </Button>
              </div>
            </section>

            {/* AI Learning Logic Flow */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-semibold tracking-tight">Core Learning Logic</h2>
                </div>
                <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest">
                  Live Adaptive Processing
                </Badge>
              </div>

              <div className="bg-white rounded-[32px] border border-border p-12 relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[120px]" />
                </div>

                <div className="relative flex items-center justify-between gap-4">
                  <FlowNode 
                    icon={Database} 
                    title="Student Input" 
                    description="Capturing behavioral data, quiz results, and interaction patterns."
                    delay={0.1}
                  />
                  <FlowLine delay={0.3} />
                  <FlowNode 
                    icon={Cpu} 
                    title="Adaptive Engine" 
                    description="Neural processing of knowledge gaps and cognitive load."
                    active
                    delay={0.5}
                  />
                  <FlowLine delay={0.7} />
                  <FlowNode 
                    icon={Target} 
                    title="Evaluation Logic" 
                    description="Validating mastery through multi-dimensional assessment."
                    delay={0.9}
                  />
                  <FlowLine delay={1.1} />
                  <FlowNode 
                    icon={Sparkles} 
                    title="Personalized Output" 
                    description="Dynamic content generation tailored to your unique pace."
                    delay={1.3}
                  />
                </div>

                {/* Flow Labels */}
                <div className="mt-12 grid grid-cols-4 gap-4 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Data Ingestion</div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">AI Synthesis</div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Mastery Check</div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Experience Delivery</div>
                </div>
              </div>
            </section>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Learning Modules */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold tracking-tight">Active Modules</h2>
                  <Button variant="link" className="text-xs text-primary p-0 h-auto">View All</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ModuleCard 
                    title="Neural Network Architectures" 
                    category="Machine Learning" 
                    progress={78} 
                    icon={BrainCircuit}
                    color="bg-blue-50 text-blue-600"
                  />
                  <ModuleCard 
                    title="Advanced Data Structures" 
                    category="Computer Science" 
                    progress={45} 
                    icon={Database}
                    color="bg-emerald-50 text-emerald-600"
                  />
                  <ModuleCard 
                    title="Cognitive Psychology in AI" 
                    category="Humanities" 
                    progress={92} 
                    icon={Target}
                    color="bg-purple-50 text-purple-600"
                  />
                  <ModuleCard 
                    title="Ethical AI Frameworks" 
                    category="Ethics" 
                    progress={12} 
                    icon={CheckCircle2}
                    color="bg-orange-50 text-orange-600"
                  />
                </div>
              </div>

              {/* Journey Sidebar */}
              <div className="space-y-6">
                <h2 className="text-lg font-semibold tracking-tight">Your Journey</h2>
                <Card className="border-border/50 bg-white">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center font-bold text-sm">
                        64%
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Weekly Goal</p>
                        <p className="text-xs text-muted-foreground">12.4 / 20 hours completed</p>
                      </div>
                    </div>
                    
                    <Separator />

                    <div className="space-y-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Upcoming Milestones</p>
                      {[
                        { title: "Mastery Quiz: CNNs", time: "Tomorrow, 10:00 AM", type: "quiz" },
                        { title: "Project: Sentiment Analysis", time: "Fri, 14 Apr", type: "project" },
                        { title: "Live Session: AI Ethics", time: "Sat, 15 Apr", type: "session" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3 group cursor-pointer">
                          <div className="mt-1 w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                          <div>
                            <p className="text-xs font-medium group-hover:text-primary transition-colors">{item.title}</p>
                            <p className="text-[10px] text-muted-foreground">{item.time}</p>
                          </div>
                          <ChevronRight className="ml-auto w-3.5 h-3.5 text-muted-foreground/40" />
                        </div>
                      ))}
                    </div>

                    <Button variant="secondary" className="w-full text-xs rounded-xl h-10 group">
                      View Full Roadmap
                      <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
