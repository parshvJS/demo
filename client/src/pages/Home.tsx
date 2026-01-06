/**
 * Neo-Brutalist Financial Authority Landing Page
 * Design Philosophy: Stark, powerful design with heavy typography and high-contrast layouts
 * Color Palette: Deep charcoal (#1A1A1A), pure white (#FFFFFF), gold (#D4AF37)
 * Typography: Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (data)
 */

import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Globe, Shield, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section - Diagonal Split */}
      <section className="relative min-h-screen flex items-center">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left: Text Content (60%) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <h1 className="text-display text-[96px] leading-[0.9] tracking-tight">
                  BEST GLOBAL<br />
                  <span className="text-primary">INVESTMENT</span><br />
                  STRATEGIES
                </h1>
                <div className="h-2 w-32 bg-primary"></div>
              </div>
              
              <p className="text-[18px] leading-relaxed max-w-xl text-muted-foreground">
                Navigate the future of global finance with data-driven strategies designed for 2025 and beyond. 
                Maximize returns through strategic diversification, international exposure, and thematic investing.
              </p>

              <div className="flex gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-[16px] font-medium px-8 py-6 transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_0_0_#B8941F]"
                >
                  Explore Strategies <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background text-[16px] font-medium px-8 py-6 transition-all"
                >
                  View Research
                </Button>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-8 pt-12 border-t-2 border-border">
                <div>
                  <div className="text-mono text-[48px] leading-none text-primary">9.2%</div>
                  <div className="text-[14px] text-muted-foreground mt-2">10Y Equity Returns</div>
                </div>
                <div>
                  <div className="text-mono text-[48px] leading-none text-primary">65%</div>
                  <div className="text-[14px] text-muted-foreground mt-2">Optimal Diversification</div>
                </div>
                <div>
                  <div className="text-mono text-[48px] leading-none text-primary">12</div>
                  <div className="text-[14px] text-muted-foreground mt-2">Asset Classes</div>
                </div>
              </div>
            </div>

            {/* Right: Visual (40%) */}
            <div className="lg:col-span-5">
              <div className="relative">
                <img 
                  src="/images/risk_return.png" 
                  alt="Efficient Frontier Analysis" 
                  className="w-full h-auto border-4 border-foreground"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-3 text-mono text-[20px] border-4 border-foreground">
                  EFFICIENT FRONTIER
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* Core Principles Section */}
      <section className="py-24 bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-display text-[64px] leading-[0.95]">
                CORE<br />
                PRINCIPLES
              </h2>
              <div className="h-2 w-24 bg-primary mt-6"></div>
              <p className="text-[16px] text-muted-foreground mt-8 leading-relaxed">
                Modern Portfolio Theory provides the foundation for optimal investment strategies through 
                systematic diversification and risk-return optimization.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-8">
              {/* Principle 1 */}
              <div className="border-l-8 border-primary pl-6 py-4">
                <h3 className="text-display text-[32px] mb-3">DIVERSIFICATION</h3>
                <p className="text-[16px] text-muted-foreground leading-relaxed">
                  Reduce unsystematic risk by combining assets with low or negative correlations. 
                  Strategic allocation across regions, sectors, and asset classes smooths volatility 
                  and enhances risk-adjusted returns.
                </p>
              </div>

              {/* Principle 2 */}
              <div className="border-l-8 border-foreground pl-6 py-4">
                <h3 className="text-display text-[32px] mb-3">RISK OPTIMIZATION</h3>
                <p className="text-[16px] text-muted-foreground leading-relaxed">
                  Maximize expected returns for a defined level of risk through careful portfolio construction. 
                  The efficient frontier represents the set of optimal portfolios that offer the highest 
                  return for each risk level.
                </p>
              </div>

              {/* Principle 3 */}
              <div className="border-l-8 border-primary pl-6 py-4">
                <h3 className="text-display text-[32px] mb-3">GLOBAL EXPOSURE</h3>
                <p className="text-[16px] text-muted-foreground leading-relaxed">
                  Capture growth opportunities across international markets while mitigating domestic 
                  concentration risk. Geographic diversification provides access to emerging market 
                  premiums and currency diversification benefits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* Key Strategies Section */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-display text-[64px] leading-[0.95] mb-6">
              KEY STRATEGIES
            </h2>
            <div className="h-2 w-32 bg-primary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Strategy 1 */}
            <div className="border-4 border-foreground p-8 bg-card hover:bg-primary hover:text-primary-foreground transition-all group">
              <TrendingUp className="h-12 w-12 mb-6" />
              <h3 className="text-display text-[24px] mb-4">STRATEGIC ALLOCATION</h3>
              <p className="text-[14px] leading-relaxed opacity-90">
                Long-term target mix of equities, bonds, and alternatives with periodic rebalancing.
              </p>
            </div>

            {/* Strategy 2 */}
            <div className="border-4 border-foreground p-8 bg-card hover:bg-primary hover:text-primary-foreground transition-all group">
              <Globe className="h-12 w-12 mb-6" />
              <h3 className="text-display text-[24px] mb-4">INTERNATIONAL DIVERSIFICATION</h3>
              <p className="text-[14px] leading-relaxed opacity-90">
                Global market exposure to capture growth and reduce US concentration risk.
              </p>
            </div>

            {/* Strategy 3 */}
            <div className="border-4 border-foreground p-8 bg-card hover:bg-primary hover:text-primary-foreground transition-all group">
              <BarChart3 className="h-12 w-12 mb-6" />
              <h3 className="text-display text-[24px] mb-4">THEMATIC INVESTING</h3>
              <p className="text-[14px] leading-relaxed opacity-90">
                Focus on structural trends: AI, Energy Transition, Longevity, Deglobalization.
              </p>
            </div>

            {/* Strategy 4 */}
            <div className="border-4 border-foreground p-8 bg-card hover:bg-primary hover:text-primary-foreground transition-all group">
              <Shield className="h-12 w-12 mb-6" />
              <h3 className="text-display text-[24px] mb-4">RISK MANAGEMENT</h3>
              <p className="text-[14px] leading-relaxed opacity-90">
                Currency hedging, stress testing, and tactical allocation to protect capital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* Data Visualization Section */}
      <section className="py-24 bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/images/asset_performance.png" 
                alt="Asset Class Performance" 
                className="w-full h-auto border-4 border-foreground"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-display text-[56px] leading-[0.95]">
                ASSET CLASS<br />
                PERFORMANCE
              </h2>
              <div className="h-2 w-24 bg-primary"></div>
              <p className="text-[16px] text-muted-foreground leading-relaxed">
                Historical 10-year annualized returns demonstrate the superior performance of 
                diversified portfolios. Private equity leads at <span className="text-mono text-primary">11.5%</span>, 
                followed by global equities at <span className="text-mono text-primary">9.2%</span>.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="border-2 border-border p-4">
                  <div className="text-mono text-[32px] text-primary">11.5%</div>
                  <div className="text-[12px] text-muted-foreground">Private Equity</div>
                </div>
                <div className="border-2 border-border p-4">
                  <div className="text-mono text-[32px] text-primary">9.2%</div>
                  <div className="text-[12px] text-muted-foreground">Global Equities</div>
                </div>
                <div className="border-2 border-border p-4">
                  <div className="text-mono text-[32px] text-primary">8.5%</div>
                  <div className="text-[12px] text-muted-foreground">Real Estate</div>
                </div>
                <div className="border-2 border-border p-4">
                  <div className="text-mono text-[32px] text-primary">7.8%</div>
                  <div className="text-[12px] text-muted-foreground">Emerging Markets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* Regional Allocation Section */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-display text-[56px] leading-[0.95]">
                REGIONAL<br />
                ALLOCATION
              </h2>
              <div className="h-2 w-24 bg-primary"></div>
              <p className="text-[16px] text-muted-foreground leading-relaxed">
                Strategic geographic distribution varies by risk profile. Conservative portfolios 
                maintain <span className="text-mono text-primary">45%</span> North American exposure, 
                while aggressive strategies increase Asia Pacific allocation to <span className="text-mono text-primary">25%</span>.
              </p>
              <div className="space-y-4 pt-6">
                <div className="flex justify-between items-center border-b-2 border-border pb-3">
                  <span className="text-[14px]">North America</span>
                  <span className="text-mono text-primary">35-45%</span>
                </div>
                <div className="flex justify-between items-center border-b-2 border-border pb-3">
                  <span className="text-[14px]">Europe</span>
                  <span className="text-mono text-primary">20-25%</span>
                </div>
                <div className="flex justify-between items-center border-b-2 border-border pb-3">
                  <span className="text-[14px]">Asia Pacific</span>
                  <span className="text-mono text-primary">15-25%</span>
                </div>
                <div className="flex justify-between items-center border-b-2 border-border pb-3">
                  <span className="text-[14px]">Emerging Markets</span>
                  <span className="text-mono text-primary">10-15%</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="/images/regional_allocation.png" 
                alt="Regional Allocation Strategy" 
                className="w-full h-auto border-4 border-foreground"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* CTA Section */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-display text-[72px] leading-[0.95] mb-8">
            START BUILDING<br />
            YOUR PORTFOLIO
          </h2>
          <p className="text-[18px] mb-12 max-w-2xl mx-auto opacity-90">
            Access comprehensive research, data-driven insights, and strategic frameworks 
            to optimize your global investment strategy for long-term success.
          </p>
          <Button 
            size="lg" 
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-[18px] font-bold px-12 py-8 border-4 border-primary-foreground transition-all hover:translate-y-[-4px] hover:shadow-[0_8px_0_0_#1A1A1A]"
          >
            GET STARTED NOW <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t-8 border-primary">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[14px] text-muted-foreground">
              © 2025 Best Global Investment Strategies. Research by Manus AI.
            </div>
            <div className="flex gap-8 text-[14px]">
              <a href="#" className="hover:text-primary transition-colors">Research</a>
              <a href="#" className="hover:text-primary transition-colors">Strategies</a>
              <a href="#" className="hover:text-primary transition-colors">Data</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
