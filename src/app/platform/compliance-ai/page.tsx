import React from 'react';
import { Metadata } from 'next';
import ComplianceHero from '@/components/platform/compliance-ai/ComplianceHero';
import HowItWorks from '@/components/platform/compliance-ai/HowItWorks';
import Capabilities from '@/components/platform/compliance-ai/Capabilities';
import RegulationLibrary from '@/components/platform/compliance-ai/RegulationLibrary';
import Playbooks from '@/components/platform/compliance-ai/Playbooks';
import Integrations from '@/components/platform/compliance-ai/Integrations';
import UseCases from '@/components/platform/compliance-ai/UseCases';
import CTA from '@/components/platform/compliance-ai/CTA';
import ComplianceStream from '@/components/platform/compliance-ai/ComplianceStream';
import ComplianceInfrastructure from '@/components/platform/compliance-ai/ComplianceInfrastructure';

export const metadata: Metadata = {
    title: "Compliance AI | Aeiforo",
    description: "Automate your regulatory compliance with our AI Copilot. Audit-ready answers, checklist generation, and real-time monitoring for global regulations.",
};

export default function ComplianceAIPage() {
    return (
        <main className="min-h-screen bg-white">
            <ComplianceHero />
            <HowItWorks />
            <Capabilities />
            <RegulationLibrary />
            <Playbooks />
            <Integrations />
            <UseCases />
            <ComplianceInfrastructure />
            <ComplianceStream />
            <CTA />
        </main>
    );
}
