'use client'

import { useState } from 'react'
import {
  Sparkles,
  Target,
  TrendingUp,
  Search,
  FileText,
  BarChart3,
  Mail,
  Instagram,
  MessageCircle,
  Calendar,
  Zap,
  Users
} from 'lucide-react'

type Tool = 'content' | 'seo' | 'social' | 'email' | 'analytics' | 'campaign'

export default function Home() {
  const [activeTool, setActiveTool] = useState<Tool | null>(null)
  const [userInput, setUserInput] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const tools = [
    {
      id: 'content' as Tool,
      name: 'Content Creator',
      icon: FileText,
      description: 'Generate konten marketing berkualitas tinggi',
      color: 'bg-purple-500'
    },
    {
      id: 'seo' as Tool,
      name: 'SEO Optimizer',
      icon: Search,
      description: 'Analisis dan optimasi SEO website',
      color: 'bg-green-500'
    },
    {
      id: 'social' as Tool,
      name: 'Social Media Manager',
      icon: Instagram,
      description: 'Kelola dan jadwalkan konten social media',
      color: 'bg-pink-500'
    },
    {
      id: 'email' as Tool,
      name: 'Email Campaign',
      icon: Mail,
      description: 'Buat email marketing yang engaging',
      color: 'bg-blue-500'
    },
    {
      id: 'analytics' as Tool,
      name: 'Analytics Dashboard',
      icon: BarChart3,
      description: 'Monitor performa campaign',
      color: 'bg-orange-500'
    },
    {
      id: 'campaign' as Tool,
      name: 'Campaign Planner',
      icon: Calendar,
      description: 'Rencanakan strategi marketing',
      color: 'bg-indigo-500'
    }
  ]

  const generateContent = (type: Tool, input: string) => {
    setLoading(true)

    setTimeout(() => {
      let generatedResult = ''

      switch(type) {
        case 'content':
          generatedResult = `📝 KONTEN MARKETING GENERATED

Topik: ${input}

**Headline Utama:**
"${input}: Solusi Terbaik untuk Meningkatkan Bisnis Anda"

**Sub-headline:**
"Dapatkan hasil maksimal dengan strategi terbukti yang meningkatkan conversion hingga 300%"

**Body Copy:**
Di era digital yang serba cepat ini, ${input.toLowerCase()} menjadi kunci kesuksesan bisnis modern. Kami memahami tantangan yang Anda hadapi dalam mengembangkan bisnis.

**Key Points:**
✓ Meningkatkan brand awareness hingga 5x lipat
✓ ROI yang terukur dan transparan
✓ Dukungan tim profesional 24/7
✓ Teknologi AI terkini untuk hasil optimal

**Call to Action:**
"Mulai Transformasi Digital Anda Hari Ini - Gratis 14 Hari!"

**Hashtags:**
#DigitalMarketing #${input.replace(/\s/g, '')} #BisnisOnline #MarketingStrategy

---
💡 Tips: Gunakan visual menarik dan testimoni customer untuk meningkatkan engagement!`
          break

        case 'seo':
          generatedResult = `🔍 ANALISIS SEO UNTUK: ${input}

**Score SEO:** 78/100 ⭐⭐⭐⭐

**Keywords Rekomendasi:**
1. ${input} terbaik (Volume: 2,400/bulan, Difficulty: Medium)
2. cara ${input.toLowerCase()} (Volume: 1,800/bulan, Difficulty: Easy)
3. ${input} untuk pemula (Volume: 1,200/bulan, Difficulty: Easy)
4. jasa ${input.toLowerCase()} (Volume: 980/bulan, Difficulty: Medium)
5. ${input} online (Volume: 3,100/bulan, Difficulty: Hard)

**Optimasi On-Page:**
✓ Title Tag: "${input} Terbaik 2026 | Panduan Lengkap & Tips"
✓ Meta Description: "Pelajari ${input.toLowerCase()} dari ahli. Panduan lengkap dengan tips praktis untuk hasil maksimal. Gratis konsultasi!"
✓ H1: "Panduan Lengkap ${input} untuk Pemula dan Profesional"
✓ H2 Tags: Gunakan variasi long-tail keywords
✓ Image Alt Text: Tambahkan keyword pada semua gambar

**Technical SEO:**
• Page Speed: Optimasi ke <2 detik
• Mobile-Friendly: Pastikan responsive design
• Schema Markup: Tambahkan Article/Product schema
• Internal Links: 5-10 link ke halaman terkait

**Content Strategy:**
• Buat 2-3 artikel pilar (2000+ kata)
• Update konten setiap bulan
• Tambahkan video/infografis
• Dapatkan backlink dari 10+ website authority

**Estimasi Traffic:** +1,500 visitors/bulan dalam 3 bulan`
          break

        case 'social':
          generatedResult = `📱 STRATEGI SOCIAL MEDIA: ${input}

**JADWAL POSTING (7 Hari)**

**Senin - Motivasi:**
🎯 "Start your week strong! ${input} tip: [Your tip here]"
⏰ Jam: 08:00 & 18:00
📊 Platform: Instagram, Facebook, LinkedIn

**Selasa - Edukasi:**
📚 "Tutorial Tuesday: Cara menggunakan ${input.toLowerCase()} untuk..."
⏰ Jam: 10:00 & 19:00
📊 Platform: Instagram Reels, TikTok, YouTube Shorts

**Rabu - Engagement:**
💬 "Q&A Wednesday: Tanya jawab seputar ${input}"
⏰ Jam: 12:00 & 20:00
📊 Platform: Instagram Stories, Twitter

**Kamis - Behind The Scenes:**
🎬 "Lihat proses dibalik ${input} kami..."
⏰ Jam: 09:00 & 17:00
📊 Platform: Instagram, Facebook Stories

**Jumat - Testimoni:**
⭐ "Client success story: Bagaimana ${input} mengubah bisnis mereka"
⏰ Jam: 11:00 & 16:00
📊 Platform: Semua platform

**Sabtu - Lifestyle:**
🌟 "Weekend vibes dengan ${input}"
⏰ Jam: 10:00
📊 Platform: Instagram, Pinterest

**Minggu - Inspirasi:**
✨ "Sunday inspiration: Quote motivasi + ${input} tips"
⏰ Jam: 09:00
📊 Platform: Instagram, Facebook

**Hashtag Strategy:**
Primary: #${input.replace(/\s/g, '')} #DigitalMarketing
Secondary: #BisnisOnline #MarketingTips #SocialMediaMarketing
Trending: Gunakan 3-5 trending hashtags relevan per hari

**Engagement Target:**
• Likes: 500+ per post
• Comments: 50+ per post
• Shares: 20+ per post
• Story views: 1000+

**Content Mix:**
40% Edukasi | 30% Engagement | 20% Promosi | 10% Entertainment`
          break

        case 'email':
          generatedResult = `📧 EMAIL MARKETING CAMPAIGN: ${input}

**Subject Lines (A/B Test):**
A: "🚀 ${input}: Dapatkan Hasil 3x Lebih Cepat!"
B: "${input} Eksklusif - Penawaran Terbatas Untuk Anda"
C: "Rahasia ${input} yang Tidak Diberitahu Kompetitor"

**Preheader:**
"Buka sekarang untuk mendapat akses eksklusif..."

**EMAIL BODY:**

---
Hi [First Name],

Pernahkah Anda merasa frustrasi dengan hasil ${input.toLowerCase()} yang tidak maksimal?

Anda tidak sendirian. 78% bisnis mengalami hal yang sama.

**Tapi ada solusinya...**

Kami telah membantu 1,000+ bisnis mencapai:
• Peningkatan conversion 250%
• ROI 5x lipat dalam 60 hari
• Automation yang menghemat 20 jam/minggu

**Khusus untuk Anda:**
✓ Free trial 14 hari (senilai Rp 500,000)
✓ 1-on-1 consultation dengan expert
✓ Template dan toolkit senilai Rp 2,000,000
✓ Akses lifetime updates

[CTA Button: "Mulai Sekarang - GRATIS"]

**Terbatas untuk 50 orang pertama!**

Sisa kuota: 23/50

Jangan lewatkan kesempatan ini. Daftar sekarang sebelum terlambat.

To your success,
[Your Name]
Tim ${input}

P.S. Masih ragu? Lihat testimoni 500+ clients kami [Link]

---

**FOLLOW-UP SEQUENCE:**

Day 3: "Sudah coba? Ini yang terlewat..."
Day 7: "Last chance - Promo berakhir 24 jam lagi"
Day 14: "Kami rindu Anda! Special comeback offer"

**Metrics Target:**
• Open Rate: 25-30%
• Click Rate: 5-8%
• Conversion: 2-4%
• Unsubscribe: <0.5%`
          break

        case 'analytics':
          generatedResult = `📊 ANALYTICS DASHBOARD: ${input}

**OVERVIEW - Last 30 Days**

**Traffic Metrics:**
• Total Visitors: 45,230 (+23% ↗)
• Unique Visitors: 32,100 (+18% ↗)
• Pageviews: 128,450 (+31% ↗)
• Avg. Session Duration: 3:42 (+15% ↗)
• Bounce Rate: 42% (-8% ↘)

**Traffic Sources:**
📱 Organic Search: 42% (19,000 visitors)
🔗 Direct: 28% (12,700 visitors)
📢 Social Media: 18% (8,100 visitors)
📧 Email: 8% (3,600 visitors)
💰 Paid Ads: 4% (1,800 visitors)

**Top Performing Content:**
1. "${input} - Panduan Lengkap" - 8,500 views
2. "10 Tips ${input} untuk Pemula" - 6,200 views
3. "Case Study: ${input} Success" - 4,800 views
4. "Tutorial ${input}" - 4,100 views
5. "${input} vs Alternatif" - 3,900 views

**Conversion Metrics:**
• Conversion Rate: 3.2% (+0.8% ↗)
• Total Conversions: 1,447
• Conversion Value: Rp 289,400,000
• Cost per Conversion: Rp 45,000
• ROI: 380%

**Social Media Performance:**
Instagram: 25,400 followers (+1,200)
- Engagement Rate: 4.8%
- Top Post: 3,200 likes, 245 comments

Facebook: 18,900 followers (+850)
- Reach: 125,000
- Engagement: 5,600 interactions

LinkedIn: 8,500 followers (+420)
- Impressions: 45,000
- Click Rate: 2.1%

**Email Marketing:**
• Subscriber List: 12,500 (+380)
• Open Rate: 28.5%
• Click Rate: 6.2%
• Unsubscribe: 0.3%

**Top Keywords:**
1. ${input} - Position #3 (2,400 searches)
2. cara ${input.toLowerCase()} - Position #5 (1,800 searches)
3. ${input} terbaik - Position #7 (1,200 searches)

**Recommendations:**
✓ Tingkatkan konten untuk keyword position #5-#10
✓ Fokus pada social media (engagement tinggi)
✓ Optimalkan email sequence untuk subscriber baru
✓ A/B test landing page untuk conversion rate
✓ Expand paid ads budget 20% (high ROI)`
          break

        case 'campaign':
          generatedResult = `🎯 CAMPAIGN STRATEGY: ${input}

**CAMPAIGN OVERVIEW**
Objective: Brand Awareness & Lead Generation
Duration: 90 Hari
Budget: Rp 50,000,000
Target ROI: 300%

**FASE 1: AWARENESS (Hari 1-30)**

Week 1-2: Launch & Brand Building
• Content: 12 posts edukasi tentang ${input}
• Influencer: 3 micro-influencers (10K-50K followers)
• Paid Ads: Facebook & Instagram (Rp 5,000,000)
• Blog: 4 artikel SEO-optimized
• Budget: Rp 12,000,000

Week 3-4: Engagement Boost
• Interactive content (polls, quiz, live session)
• User-generated content campaign
• Email series (welcome sequence)
• Webinar gratis: "Mastering ${input}"
• Budget: Rp 8,000,000

**FASE 2: CONSIDERATION (Hari 31-60)**

Week 5-6: Authority Building
• Case studies & testimonials
• Expert interviews & podcast
• YouTube video series (5 episodes)
• LinkedIn thought leadership
• Budget: Rp 10,000,000

Week 7-8: Lead Nurturing
• Lead magnet (eBook/Template ${input})
• Email drip campaign
• Retargeting ads untuk website visitors
• Free consultation offers
• Budget: Rp 8,000,000

**FASE 3: CONVERSION (Hari 61-90)**

Week 9-10: Sales Push
• Limited-time offer campaign
• Flash sale (48 jam)
• Urgency & scarcity marketing
• Partnership & affiliate program
• Budget: Rp 7,000,000

Week 11-12: Optimization & Scale
• A/B testing semua channel
• Double down pada winning campaigns
• Customer success stories
• Referral program launch
• Budget: Rp 5,000,000

**CONTENT CALENDAR:**

Platform Breakdown:
• Instagram: 3 posts/day + 5 stories/day
• Facebook: 2 posts/day
• LinkedIn: 1 post/day
• TikTok: 3 videos/week
• YouTube: 2 videos/week
• Blog: 3 articles/week
• Email: 2 broadcasts/week

**KPIs & TARGETS:**

Awareness:
• Reach: 500,000 people
• Impressions: 2,000,000
• Followers: +5,000

Engagement:
• Likes: 25,000
• Comments: 2,500
• Shares: 1,500
• Website Traffic: 50,000 visitors

Conversion:
• Leads: 2,000
• Customers: 150
• Revenue: Rp 150,000,000
• ROI: 300%

**TEAM & RESOURCES:**
• Content Creator: 2 orang
• Social Media Manager: 1 orang
• Copywriter: 1 orang
• Designer: 1 orang
• Ads Specialist: 1 orang

**TOOLS & PLATFORMS:**
✓ Social Media: Buffer/Hootsuite
✓ Email: Mailchimp/ConvertKit
✓ Analytics: Google Analytics + Meta Business
✓ Design: Canva Pro/Figma
✓ CRM: HubSpot/Zoho

**RISK MITIGATION:**
• Backup content library (2 weeks ahead)
• Crisis management protocol
• Budget buffer 10%
• Weekly performance review

**SUCCESS METRICS:**
Week 1-4: Awareness & Reach
Week 5-8: Engagement & Traffic
Week 9-12: Leads & Revenue

📈 Next Steps: Launch kick-off meeting, finalize creative assets, set up tracking pixels`
          break
      }

      setResult(generatedResult)
      setLoading(false)
    }, 1500)
  }

  const handleGenerate = () => {
    if (activeTool && userInput.trim()) {
      generateContent(activeTool, userInput)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
                <Sparkles className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Agen Digital Marketing AI
                </h1>
                <p className="text-sm text-gray-400">Powered by AI untuk Strategi Marketing Maksimal</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold">Premium Access</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        {!activeTool && (
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Transformasi Digital Marketing Anda
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Platform AI-powered lengkap untuk content creation, SEO optimization, social media management, dan campaign analytics
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-green-400" />
                <span>10,000+ Kampanye Sukses</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                <span>ROI Rata-rata 350%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-400" />
                <span>5,000+ Pengguna Aktif</span>
              </div>
            </div>
          </div>
        )}

        {/* Tools Grid */}
        {!activeTool && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 text-left"
                >
                  <div className={`${tool.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                  <p className="text-gray-400 text-sm">{tool.description}</p>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white/20 rounded-full p-2">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {/* Active Tool Interface */}
        {activeTool && (
          <div className="space-y-6">
            <button
              onClick={() => {
                setActiveTool(null)
                setUserInput('')
                setResult('')
              }}
              className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2"
            >
              <span>←</span>
              <span>Kembali ke Tools</span>
            </button>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                {tools.find(t => t.id === activeTool) && (() => {
                  const tool = tools.find(t => t.id === activeTool)!
                  const Icon = tool.icon
                  return (
                    <>
                      <div className={`${tool.color} w-16 h-16 rounded-xl flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold">{tool.name}</h2>
                        <p className="text-gray-400">{tool.description}</p>
                      </div>
                    </>
                  )
                })()}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    {activeTool === 'content' && 'Topik atau Produk'}
                    {activeTool === 'seo' && 'URL Website atau Keyword'}
                    {activeTool === 'social' && 'Brand atau Produk'}
                    {activeTool === 'email' && 'Topik Email Campaign'}
                    {activeTool === 'analytics' && 'Nama Campaign atau Website'}
                    {activeTool === 'campaign' && 'Nama Produk atau Layanan'}
                  </label>
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                    placeholder={
                      activeTool === 'content' ? 'Contoh: Digital Marketing Course' :
                      activeTool === 'seo' ? 'Contoh: www.example.com atau "digital marketing"' :
                      activeTool === 'social' ? 'Contoh: Coffee Shop Jakarta' :
                      activeTool === 'email' ? 'Contoh: Product Launch New Feature' :
                      activeTool === 'analytics' ? 'Contoh: Q1 2026 Campaign' :
                      'Contoh: Online Course Platform'
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!userInput.trim() || loading}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate dengan AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results */}
            {result && (
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold flex items-center space-x-2">
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                    <span>Hasil Generate AI</span>
                  </h3>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(result)
                      alert('Berhasil disalin ke clipboard!')
                    }}
                    className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    📋 Copy
                  </button>
                </div>
                <div className="bg-black/20 rounded-xl p-6 overflow-auto max-h-[600px]">
                  <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono">
                    {result}
                  </pre>
                </div>
                <div className="mt-4 flex space-x-3">
                  <button
                    onClick={handleGenerate}
                    className="flex-1 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-300 py-2 px-4 rounded-lg transition-colors"
                  >
                    🔄 Regenerate
                  </button>
                  <button
                    onClick={() => {
                      setUserInput('')
                      setResult('')
                    }}
                    className="flex-1 bg-white/10 hover:bg-white/20 py-2 px-4 rounded-lg transition-colors"
                  >
                    ✨ Buat Baru
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Features Section */}
        {!activeTool && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-4xl mb-2">🤖</div>
              <h4 className="font-bold mb-1">AI-Powered</h4>
              <p className="text-sm text-gray-400">Teknologi AI terkini untuk hasil optimal</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-4xl mb-2">⚡</div>
              <h4 className="font-bold mb-1">Instant Results</h4>
              <p className="text-sm text-gray-400">Generate konten dalam hitungan detik</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-4xl mb-2">📊</div>
              <h4 className="font-bold mb-1">Data-Driven</h4>
              <p className="text-sm text-gray-400">Keputusan berbasis data dan analytics</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-4xl mb-2">🎯</div>
              <h4 className="font-bold mb-1">ROI Maksimal</h4>
              <p className="text-sm text-gray-400">Optimasi untuk hasil terbaik</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-400 text-sm">
          <p>© 2026 Agen Digital Marketing AI. Powered by Advanced AI Technology.</p>
        </div>
      </footer>
    </main>
  )
}
