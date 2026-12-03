"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Cloud } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { AnnotatedBlueprintSvg, ConversionCostRadialSvg } from "@/components/animated-visuals"

export default function AwsVsAzureEstimatorPage() {
  const [containers, setContainers] = useState(4)
  const [dbGb, setDbGb] = useState(250)
  const [egressGb, setEgressGb] = useState(500)
  const [llmTokensMillions, setLlmTokensMillions] = useState(25)

  const calc = useMemo(() => {
    const awsCompute = containers * 48
    const azureCompute = containers * 52
    const awsDb = 85 + dbGb * 0.22
    const azureDb = 92 + dbGb * 0.24
    const awsNet = Math.max(0, egressGb - 100) * 0.09
    const azureNet = Math.max(0, egressGb - 100) * 0.087
    const llm = llmTokensMillions * 2.8

    return {
      awsTotal: Math.round(awsCompute + awsDb + awsNet + llm),
      azureTotal: Math.round(azureCompute + azureDb + azureNet + llm),
      rows: [
        { item: "App Containers / Compute", aws: Math.round(awsCompute), azure: Math.round(azureCompute) },
        { item: "Managed PostgreSQL / SQL", aws: Math.round(awsDb), azure: Math.round(azureDb) },
        { item: "Cloud Data Egress", aws: Math.round(awsNet), azure: Math.round(azureNet) },
        { item: "Private VPC AI Inference (Bedrock / Azure OpenAI)", aws: Math.round(llm), azure: Math.round(llm) },
      ],
    }
  }, [containers, dbGb, egressGb, llmTokensMillions])

  return (
    <StudioPage watermark="CLOUD FINOPS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-10">
        <div className="space-y-3">
          <StudioEyebrow>Free Cloud Architecture Estimator</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            AWS vs. Azure Monthly Cloud &amp; AI Cost Estimator
          </h1>
          <p className="text-sm sm:text-base text-[#4a4a4a] max-w-3xl">
            Model monthly US/UK/UAE VPC hosting spend across containers, managed databases, network egress, and private enterprise AI inference before committing infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 sg-glass p-6 space-y-5">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Cloud className="w-4 h-4 text-[#e01e1e]" /> Production Workload Inputs
            </h2>
            <div className="space-y-4 text-xs sm:text-sm">
              <label className="block">
                <span className="flex justify-between font-medium mb-1">
                  <span>App / API Compute Instances</span>
                  <strong className="font-mono">{containers} nodes</strong>
                </span>
                <input type="range" min={1} max={32} value={containers} onChange={(e) => setContainers(Number(e.target.value))} className="w-full accent-[#e01e1e]" />
              </label>
              <label className="block">
                <span className="flex justify-between font-medium mb-1">
                  <span>Managed Database Storage</span>
                  <strong className="font-mono">{dbGb} GB</strong>
                </span>
                <input type="range" min={50} max={2000} step={50} value={dbGb} onChange={(e) => setDbGb(Number(e.target.value))} className="w-full accent-[#e01e1e]" />
              </label>
              <label className="block">
                <span className="flex justify-between font-medium mb-1">
                  <span>Monthly Outbound Traffic</span>
                  <strong className="font-mono">{egressGb} GB</strong>
                </span>
                <input type="range" min={50} max={5000} step={50} value={egressGb} onChange={(e) => setEgressGb(Number(e.target.value))} className="w-full accent-[#e01e1e]" />
              </label>
              <label className="block">
                <span className="flex justify-between font-medium mb-1">
                  <span>Private LLM Tokens / Month</span>
                  <strong className="font-mono">{llmTokensMillions}M tokens</strong>
                </span>
                <input type="range" min={0} max={200} step={5} value={llmTokensMillions} onChange={(e) => setLlmTokensMillions(Number(e.target.value))} className="w-full accent-[#e01e1e]" />
              </label>
            </div>
          </div>

          <div className="lg:col-span-7 sg-glass p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-black/10">
                <span className="sg-mono text-[#e01e1e]">Estimated AWS Total</span>
                <strong className="block text-3xl font-semibold mt-1">${calc.awsTotal.toLocaleString("en-US")}/mo</strong>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-black/10">
                <span className="sg-mono text-[#111111]">Estimated Azure Total</span>
                <strong className="block text-3xl font-semibold mt-1">${calc.azureTotal.toLocaleString("en-US")}/mo</strong>
              </div>
            </div>
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-black/15 text-[#4a4a4a]">
                  <th className="py-2">Infrastructure Component</th>
                  <th className="py-2 font-mono">AWS Est.</th>
                  <th className="py-2 font-mono">Azure Est.</th>
                </tr>
              </thead>
              <tbody>
                {calc.rows.map((r) => (
                  <tr key={r.item} className="border-b border-black/10">
                    <td className="py-2.5 font-medium">{r.item}</td>
                    <td className="py-2.5 font-mono">${r.aws}/mo</td>
                    <td className="py-2.5 font-mono">${r.azure}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-wrap gap-3">
              <Link href="/us/hire-aws-devops-developers" className="sg-pill-btn text-xs">
                Hire Cloud &amp; FinOps Engineers
              </Link>
              <Link href="/blog/how-to-migrate-legacy-dotnet-apps-to-azure-zero-downtime" className="sg-pill-btn-outline text-xs">
                Read .NET to Azure Guide
              </Link>
            </div>
          </div>
        </div>

        <ConversionCostRadialSvg currencyCode="FINOPS" savingsLabel="25–45% Cloud & Inference Trim" />

        <TrustStrip />

        <AnnotatedBlueprintSvg
          eyebrow="FinOps & Private VPC Architecture"
          title="Autoscaling Compute, Managed Postgres & Private LLM Routing"
          layers={[
            "Autoscaled Container Mesh",
            "Private Bedrock / Azure OpenAI",
            "Multi-AZ Managed Postgres",
            "Cost Telemetry & Reserved Plan",
          ]}
          imageSrc="/images/blog-software-collaboration.svg"
        />

        <MultiStepEnquiryForm compact sourceLabel="tool_aws_azure" />
      </div>
    </StudioPage>
  )
}
