// Demo data so every screen can be clicked through before the backend exists.
// Replace with API calls once the NestJS backend is ready.

export type MemberStatus = 'Active' | 'Due soon' | 'Overdue' | 'Expired' | 'Frozen';

export type Member = {
  id: string;
  name: string;
  phone: string;
  plan: string;
  status: MemberStatus;
  joined: string;
  expires: string;
  due: number;
  visitsThisMonth: number;
  streak: number;
  trainer: string;
  goal: string;
  weights: number[]; // kg, last 6 months
  autopay: boolean;
};

export const gym = {
  name: 'Iron Pulse Fitness',
  branch: 'Andheri West',
  owner: 'Rahul Mehta',
  plan: 'Growth',
  city: 'Mumbai',
};

export const members: Member[] = [
  { id: '1', name: 'Aarav Sharma', phone: '+91 98200 11223', plan: 'Quarterly', status: 'Active', joined: 'Mar 2025', expires: '18 Feb 2027', due: 0, visitsThisMonth: 9, streak: 6, trainer: 'Vikram', goal: 'Fat loss', weights: [92, 90, 88.5, 87, 85.2, 84], autopay: true },
  { id: '2', name: 'Priya Nair', phone: '+91 99300 45567', plan: 'Monthly', status: 'Due soon', joined: 'Jul 2025', expires: '15 Dec 2026', due: 1800, visitsThisMonth: 7, streak: 3, trainer: 'Sana', goal: 'Strength', weights: [61, 61.5, 62, 62.4, 63, 63.5], autopay: false },
  { id: '3', name: 'Kabir Khan', phone: '+91 98111 76543', plan: 'Annual', status: 'Active', joined: 'Jan 2024', expires: '02 Jan 2027', due: 0, visitsThisMonth: 11, streak: 11, trainer: 'Vikram', goal: 'Muscle gain', weights: [70, 71.2, 72, 73.1, 74, 74.8], autopay: true },
  { id: '4', name: 'Sneha Iyer', phone: '+91 90040 22110', plan: 'Monthly', status: 'Overdue', joined: 'Sep 2025', expires: '05 Dec 2026', due: 1800, visitsThisMonth: 2, streak: 0, trainer: 'Sana', goal: 'General fitness', weights: [58, 57.6, 57.2, 57, 56.8, 56.5], autopay: false },
  { id: '5', name: 'Rohan Desai', phone: '+91 98670 33445', plan: 'PT 12 sessions', status: 'Active', joined: 'Oct 2026', expires: '10 Jan 2027', due: 0, visitsThisMonth: 8, streak: 4, trainer: 'Arjun', goal: 'Fat loss', weights: [101, 99.5, 98, 97, 95.5, 94.2], autopay: true },
  { id: '6', name: 'Ananya Gupta', phone: '+91 99876 54321', plan: 'Quarterly', status: 'Due soon', joined: 'Jun 2025', expires: '19 Dec 2026', due: 4800, visitsThisMonth: 6, streak: 2, trainer: 'Sana', goal: 'Toning', weights: [66, 65.2, 64.8, 64, 63.6, 63.1], autopay: false },
  { id: '7', name: 'Mohit Verma', phone: '+91 98190 88776', plan: 'Monthly', status: 'Expired', joined: 'Feb 2025', expires: '20 Nov 2026', due: 0, visitsThisMonth: 0, streak: 0, trainer: 'Arjun', goal: 'Strength', weights: [80, 80.5, 81, 81, 80.8, 81], autopay: false },
  { id: '8', name: 'Isha Kapoor', phone: '+91 90220 11998', plan: 'Annual', status: 'Frozen', joined: 'Aug 2024', expires: '14 Aug 2027', due: 0, visitsThisMonth: 0, streak: 0, trainer: 'Sana', goal: 'Post-injury rehab', weights: [55, 55.4, 55.8, 56, 56, 56.2], autopay: true },
  { id: '9', name: 'Dev Malhotra', phone: '+91 98330 65432', plan: 'Monthly', status: 'Active', joined: 'Nov 2026', expires: '28 Dec 2026', due: 0, visitsThisMonth: 10, streak: 8, trainer: 'Vikram', goal: 'Muscle gain', weights: [68, 68, 68.6, 69.2, 69.8, 70.4], autopay: true },
  { id: '10', name: 'Meera Joshi', phone: '+91 99200 77889', plan: 'Quarterly', status: 'Overdue', joined: 'Apr 2025', expires: '01 Dec 2026', due: 4800, visitsThisMonth: 1, streak: 0, trainer: 'Arjun', goal: 'Fat loss', weights: [74, 73, 72.5, 72.6, 72.9, 73.2], autopay: false },
];

export const statusTone = {
  Active: 'green',
  'Due soon': 'amber',
  Overdue: 'red',
  Expired: 'neutral',
  Frozen: 'blue',
} as const;

export const plans = [
  { id: 'p1', name: 'Monthly', price: 1800, duration: '1 month', members: 142, popular: false },
  { id: 'p2', name: 'Quarterly', price: 4800, duration: '3 months', members: 118, popular: true },
  { id: 'p3', name: 'Half-yearly', price: 8500, duration: '6 months', members: 46, popular: false },
  { id: 'p4', name: 'Annual', price: 15000, duration: '12 months', members: 61, popular: false },
  { id: 'p5', name: 'PT 12 sessions', price: 9000, duration: '12 sessions', members: 24, popular: false },
];

export const kpis = {
  activeMembers: 391,
  activeDelta: 6.2,
  collectedThisMonth: 486500,
  collectedDelta: 12.4,
  dueThisWeek: 38400,
  dueCount: 14,
  checkInsToday: 126,
  checkInsDelta: -3.1,
  newJoins: 23,
  renewalRate: 0.82,
};

export const weeklyCheckins = [98, 112, 104, 131, 118, 74, 126];
export const weekLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const monthlyRevenue = [3.42, 3.66, 3.9, 3.71, 4.12, 4.48, 4.86]; // lakh
export const monthLabels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export type Payment = { id: string; member: string; amount: number; method: 'UPI AutoPay' | 'UPI' | 'Card' | 'Cash'; date: string; plan: string; status: 'Paid' | 'Failed' | 'Pending' };
export const payments: Payment[] = [
  { id: 't1', member: 'Kabir Khan', amount: 15000, method: 'UPI AutoPay', date: 'Today, 9:12 AM', plan: 'Annual', status: 'Paid' },
  { id: 't2', member: 'Dev Malhotra', amount: 1800, method: 'UPI', date: 'Today, 7:40 AM', plan: 'Monthly', status: 'Paid' },
  { id: 't3', member: 'Sneha Iyer', amount: 1800, method: 'UPI AutoPay', date: 'Yesterday', plan: 'Monthly', status: 'Failed' },
  { id: 't4', member: 'Rohan Desai', amount: 9000, method: 'Card', date: 'Yesterday', plan: 'PT 12 sessions', status: 'Paid' },
  { id: 't5', member: 'Aarav Sharma', amount: 4800, method: 'Cash', date: '10 Dec', plan: 'Quarterly', status: 'Paid' },
  { id: 't6', member: 'Priya Nair', amount: 1800, method: 'UPI', date: '10 Dec', plan: 'Monthly', status: 'Pending' },
  { id: 't7', member: 'Ananya Gupta', amount: 4800, method: 'UPI AutoPay', date: '09 Dec', plan: 'Quarterly', status: 'Paid' },
];

export const expenses = [
  { label: 'Rent', amount: 120000 },
  { label: 'Salaries', amount: 165000 },
  { label: 'Electricity', amount: 28500 },
  { label: 'Equipment upkeep', amount: 14000 },
  { label: 'Marketing', amount: 9500 },
];

export type Automation = { id: string; title: string; trigger: string; channel: 'WhatsApp' | 'Push' | 'WhatsApp + Push'; sent: number; on: boolean; tone: 'lime' | 'violet' | 'blue' | 'amber' | 'green' | 'red' };
export const automations: Automation[] = [
  { id: 'a1', title: 'Renewal reminders', trigger: '7, 3 and 1 day before expiry', channel: 'WhatsApp + Push', sent: 312, on: true, tone: 'amber' },
  { id: 'a2', title: 'Auto-charge on due date', trigger: 'UPI AutoPay / saved card', channel: 'WhatsApp', sent: 188, on: true, tone: 'green' },
  { id: 'a3', title: 'Failed payment retry', trigger: 'Retries for 3 days, then alerts you', channel: 'WhatsApp', sent: 21, on: true, tone: 'red' },
  { id: 'a4', title: 'Welcome new member', trigger: 'When a member is added', channel: 'WhatsApp + Push', sent: 23, on: true, tone: 'lime' },
  { id: 'a5', title: 'We miss you', trigger: 'No check-in for 7 days', channel: 'WhatsApp', sent: 46, on: true, tone: 'violet' },
  { id: 'a6', title: 'Win back expired', trigger: 'Day 3, 15 and 30 after expiry', channel: 'WhatsApp', sent: 37, on: true, tone: 'blue' },
  { id: 'a7', title: 'Birthday wishes + offer', trigger: 'On member birthday', channel: 'WhatsApp', sent: 12, on: false, tone: 'violet' },
  { id: 'a8', title: 'Nightly owner summary', trigger: 'Every day at 9:00 PM', channel: 'WhatsApp', sent: 12, on: true, tone: 'lime' },
];

export const whatsappCredit = { used: 382, total: 500, messagesThisMonth: 1641 };

export type Post = { id: string; title: string; type: 'Reel' | 'Post' | 'Story'; date: string; status: 'Scheduled' | 'Needs approval' | 'Editing' | 'Posted'; views?: number };
export const posts: Post[] = [
  { id: 's1', title: 'Leg day transformation — Kabir', type: 'Reel', date: 'Today, 7:00 PM', status: 'Scheduled' },
  { id: 's2', title: 'New year offer: 3 + 1 months', type: 'Post', date: 'Sat, 6:30 PM', status: 'Needs approval' },
  { id: 's3', title: 'Trainer tips: deadlift form', type: 'Reel', date: 'Mon, 7:00 PM', status: 'Editing' },
  { id: 's4', title: 'Morning batch energy', type: 'Reel', date: 'Tue', status: 'Posted', views: 18400 },
  { id: 's5', title: 'Member of the month', type: 'Post', date: 'Sun', status: 'Posted', views: 6200 },
];
export const socialStats = { followers: 8420, followersDelta: 4.8, reach: 61200, reachDelta: 22.5, reelsThisMonth: 9, reelsQuota: 12 };

export type Product = { id: string; name: string; price: number; stock: number; sold: number; category: string; color: string };
export const products: Product[] = [
  { id: 'pr1', name: 'Whey Protein 1kg — Chocolate', price: 2899, stock: 18, sold: 42, category: 'Supplements', color: '#7C5CFF' },
  { id: 'pr2', name: 'Creatine Monohydrate 250g', price: 1199, stock: 4, sold: 31, category: 'Supplements', color: '#3B82F6' },
  { id: 'pr3', name: 'Iron Pulse Tee — Black', price: 799, stock: 36, sold: 27, category: 'Merch', color: '#0B0D12' },
  { id: 'pr4', name: 'Shaker Bottle 700ml', price: 349, stock: 52, sold: 64, category: 'Accessories', color: '#F97316' },
  { id: 'pr5', name: '12-week Fat Loss Diet Plan', price: 1499, stock: 999, sold: 19, category: 'Plans', color: '#10B981' },
];
export const storeStats = { salesThisMonth: 86400, orders: 73, commission: 0.06 };

export const notifications = [
  { id: 'n1', text: 'Sneha Iyer’s AutoPay failed — retrying tomorrow', time: '2h' },
  { id: 'n2', text: '14 members are due this week (₹38,400)', time: '5h' },
  { id: 'n3', text: 'Reel “New year offer” needs your approval', time: '1d' },
];

/* ---------------- Super admin (Uplift platform) ---------------- */

export type TenantGym = {
  id: string;
  name: string;
  city: string;
  country: 'India' | 'UAE';
  plan: 'Starter' | 'Growth' | 'Pro';
  members: number;
  mrr: number; // in INR equivalent
  addons: ('Social' | 'Store' | 'Pay')[];
  status: 'Active' | 'Trial' | 'Past due' | 'Suspended';
  health: number; // 0-1
  joined: string;
  owner: string;
};

export const tenants: TenantGym[] = [
  { id: 'g1', name: 'Iron Pulse Fitness', city: 'Mumbai', country: 'India', plan: 'Growth', members: 391, mrr: 12499, addons: ['Social', 'Store', 'Pay'], status: 'Active', health: 0.92, joined: 'Mar 2026', owner: 'Rahul Mehta' },
  { id: 'g2', name: 'Burn Box Studio', city: 'Dubai Marina', country: 'UAE', plan: 'Pro', members: 520, mrr: 61500, addons: ['Social', 'Pay'], status: 'Active', health: 0.88, joined: 'Jun 2026', owner: 'Omar Haddad' },
  { id: 'g3', name: 'Muscle Factory', city: 'Lucknow', country: 'India', plan: 'Starter', members: 132, mrr: 999, addons: [], status: 'Active', health: 0.61, joined: 'Aug 2026', owner: 'Imran Siddiqui' },
  { id: 'g4', name: 'FitHer Ladies Gym', city: 'Sharjah', country: 'UAE', plan: 'Growth', members: 240, mrr: 30800, addons: ['Social'], status: 'Trial', health: 0.74, joined: 'Dec 2026', owner: 'Layla Ahmed' },
  { id: 'g5', name: 'Anytime Strength', city: 'Pune', country: 'India', plan: 'Growth', members: 287, mrr: 6498, addons: ['Store'], status: 'Past due', health: 0.38, joined: 'May 2026', owner: 'Nikhil Patil' },
  { id: 'g6', name: 'CrossCore Box', city: 'Bengaluru', country: 'India', plan: 'Pro', members: 610, mrr: 19998, addons: ['Social', 'Store', 'Pay'], status: 'Active', health: 0.95, joined: 'Feb 2026', owner: 'Karthik Rao' },
  { id: 'g7', name: 'Desert Athletics', city: 'Abu Dhabi', country: 'UAE', plan: 'Starter', members: 95, mrr: 4560, addons: [], status: 'Active', health: 0.7, joined: 'Oct 2026', owner: 'Faisal Noor' },
  { id: 'g8', name: 'Gold Line Gym', city: 'Delhi', country: 'India', plan: 'Starter', members: 160, mrr: 999, addons: [], status: 'Suspended', health: 0.12, joined: 'Apr 2026', owner: 'Sumit Arora' },
];

export const platform = {
  mrr: 1842000,
  mrrDelta: 14.2,
  gyms: 214,
  gymsDelta: 9.1,
  membersManaged: 58210,
  gmv: 1260000,
  churn: 0.021,
  trials: 17,
  pastDue: 6,
  arpa: 8607,
};

export const platformMrrTrend = [6.1, 7.4, 8.9, 10.2, 11.8, 13.1, 14.6, 16.1, 18.42]; // lakh
export const platformMonths = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const revenueMix = [
  { label: 'Subscriptions', value: 812000, color: '#C8FF3D' },
  { label: 'Social service', value: 604000, color: '#7C5CFF' },
  { label: 'Uplift Pay fees', value: 188000, color: '#3B82F6' },
  { label: 'Marketplace commission', value: 142000, color: '#F97316' },
  { label: 'WhatsApp top-ups', value: 96000, color: '#25D366' },
];

export const planMix = [
  { plan: 'Starter', gyms: 104 },
  { plan: 'Growth', gyms: 82 },
  { plan: 'Pro', gyms: 28 },
];

export const marketSplit = [
  { country: 'India', gyms: 171, mrr: 1104000 },
  { country: 'UAE', gyms: 43, mrr: 738000 },
];

export const editorQueue = [
  { id: 'e1', gym: 'Burn Box Studio', title: 'HIIT class montage', due: 'Today 5 PM', editor: 'Ayesha', stage: 'Editing' },
  { id: 'e2', gym: 'CrossCore Box', title: 'Member PR compilation', due: 'Today 8 PM', editor: 'AI', stage: 'AI draft ready' },
  { id: 'e3', gym: 'Iron Pulse Fitness', title: 'New year offer', due: 'Sat', editor: 'Ravi', stage: 'Awaiting gym' },
  { id: 'e4', gym: 'FitHer Ladies Gym', title: 'Ladies batch intro (Arabic captions)', due: 'Sun', editor: 'Ayesha', stage: 'Raw uploaded' },
];

export const systemHealth = [
  { label: 'API uptime (30d)', value: '99.97%', ok: true },
  { label: 'WhatsApp delivery rate', value: '98.4%', ok: true },
  { label: 'Automation jobs today', value: '41,280', ok: true },
  { label: 'Failed jobs', value: '37', ok: false },
  { label: 'Instagram posts today', value: '96 / 97', ok: true },
];

export const whatsappUsage = { messages: 412800, metaCost: 152000, billedToGyms: 214000 };
