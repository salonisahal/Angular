import { CollaborationCard, CompanyMetric, Feature, PricingPlan, ResourceItem, Testimonial } from '../types';

export const features: Feature[] = [
  { id: 'analytics', title: 'Analytics', description: 'Reporting and engagement metrics with one-click executive summaries.', metric: '+42% clarity', icon: 'analytics' },
  { id: 'community', title: 'Community', description: 'Stronger customer relationships across every digital touchpoint.', metric: '18k members', icon: 'groups' },
  { id: 'automation', title: 'Automation', description: 'Workflow automation that keeps teams moving without manual follow-up.', metric: '12 hrs saved', icon: 'auto-awesome' },
];

export const collaborationCards: CollaborationCard[] = [
  { id: 'card-1', title: 'Live Engagement', subtitle: 'Collaborate with customers in real time', stat: '94%', icon: 'forum' },
  { id: 'card-2', title: 'AI Insights', subtitle: 'Surface trends before churn appears', stat: '3.2x', icon: 'psychology' },
  { id: 'card-3', title: 'Team Flow', subtitle: 'Unify support, success, and marketing', stat: '24/7', icon: 'hub' },
  { id: 'card-4', title: 'Secure Reports', subtitle: 'Board-ready metrics in one tap', stat: 'SOC2', icon: 'verified-user' },
];

export const testimonials: Testimonial[] = [
  { id: 't-1', name: 'Ari Morgan', company: 'Northstar Fintech', review: 'Circle turned scattered engagement data into the clearest operating rhythm our revenue team has ever had.', rating: 5, accent: 'orange' },
  { id: 't-2', name: 'Mina Patel', company: 'Helio Analytics', review: 'The reporting is fast, the interface feels premium, and our customers noticed the improvement immediately.', rating: 5, accent: 'yellow' },
  { id: 't-3', name: 'Theo Carter', company: 'Vertex Cloud', review: 'Automation removed hours of repetitive work while keeping every relationship personal and measurable.', rating: 5, accent: 'silver' },
];

export const pricingPlans: PricingPlan[] = [
  { id: 'starter', name: 'Starter', price: 'Free', cadence: 'forever', description: 'Launch engagement programs with essential analytics.', features: ['Community hub', 'Basic reports', 'Email support'], highlighted: false },
  { id: 'professional', name: 'Professional', price: '$29', cadence: 'per month', description: 'Scale teams with automation, insights, and priority workflows.', features: ['AI engagement insights', 'Advanced reports', 'Automation builder', 'Priority support'], highlighted: true },
  { id: 'enterprise', name: 'Enterprise', price: 'Custom', cadence: 'annual', description: 'Enterprise-grade controls for high-growth organizations.', features: ['Security reviews', 'Dedicated success manager', 'Custom integrations', 'SLA support'], highlighted: false },
];

export const resources: ResourceItem[] = [
  { id: 'r-1', title: 'Engagement metrics every SaaS leader should monitor', category: 'Guide', readTime: '6 min' },
  { id: 'r-2', title: 'How AI reporting improves customer success rituals', category: 'Insight', readTime: '4 min' },
  { id: 'r-3', title: 'Building trustworthy online communities at scale', category: 'Playbook', readTime: '8 min' },
  { id: 'r-4', title: 'Automation templates for revenue operations', category: 'Template', readTime: '5 min' },
  { id: 'r-5', title: 'Material analytics dashboards for mobile-first teams', category: 'Report', readTime: '7 min' },
  { id: 'r-6', title: 'Conversion-focused onboarding for engagement tools', category: 'Checklist', readTime: '3 min' },
  { id: 'r-7', title: 'Enterprise support benchmarks for SaaS platforms', category: 'Research', readTime: '9 min' },
  { id: 'r-8', title: 'Customer community launch plan', category: 'Workshop', readTime: '5 min' },
  { id: 'r-9', title: 'From feedback to roadmap: closing the loop', category: 'Guide', readTime: '6 min' },
  { id: 'r-10', title: 'Executive one-click reporting examples', category: 'Examples', readTime: '4 min' },
];

export const companyMetrics: CompanyMetric[] = [
  { id: 'm-1', label: 'Uptime', value: '99.99%' },
  { id: 'm-2', label: 'Reports created', value: '2.4M' },
  { id: 'm-3', label: 'Teams supported', value: '18k' },
  { id: 'm-4', label: 'Support CSAT', value: '97%' },
];
