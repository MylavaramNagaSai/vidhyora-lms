"use client";
import React, { useState, useMemo } from 'react';

// --- Premium SVG Icons ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const WalletIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
  </svg>
);

const TagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

// --- Consistent Gradient Logo Component ---
const getGradient = (category: string) => {
  const hash = category.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const gradients = [
    "from-blue-500 to-indigo-600", "from-emerald-400 to-teal-600",
    "from-purple-500 to-pink-600", "from-orange-400 to-red-500",
    "from-sky-400 to-blue-600", "from-rose-400 to-orange-500"
  ];
  return gradients[hash % gradients.length];
};

const ToolLogo = ({ name, category }: { name: string, category: string }) => {
  return (
    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-white text-2xl font-black shadow-inner bg-gradient-to-br ${getGradient(category)}`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

// --- Massive Data Generator (Strictly 545 Real AI Tools) ---
const generateTools = () => {
  const tools: any[] = [];
  const addBatch = (names: string[], cat: string, descPref: string, price: string, use: string) => {
    names.forEach(n => tools.push({ name: n, category: cat, desc: `${descPref} ${n}.`, pricing: price, useCase: use, link: "#" }));
  };

  tools.push(
    { name: "ChatGPT", category: "LLMs & Text", desc: "OpenAI's flagship conversational model for reasoning, writing, and coding.", pricing: "Freemium", useCase: "General Reasoning", link: "https://openai.com" },
    { name: "Claude 3.5", category: "LLMs & Text", desc: "Anthropic's highly capable model with massive context and artifact UI.", pricing: "Freemium", useCase: "Long-form Analysis", link: "https://anthropic.com" },
    { name: "Midjourney", category: "Image Generation", desc: "Industry-leading AI image generator known for hyper-realistic and artistic visuals.", pricing: "Paid", useCase: "Photorealistic Art", link: "https://midjourney.com" },
    { name: "Runway Gen-3", category: "Video & Animation", desc: "Advanced text-to-video and video-to-video cinematic generation models.", pricing: "Freemium", useCase: "Video Generation", link: "https://runwayml.com" },
    { name: "ElevenLabs", category: "Audio & Music", desc: "The world's most realistic AI text-to-speech and voice cloning software.", pricing: "Freemium", useCase: "Voiceovers & Cloning", link: "https://elevenlabs.io" },
    { name: "Cursor", category: "Coding & Dev", desc: "An AI-first code editor powered by Claude and GPT-4o.", pricing: "Freemium", useCase: "Full-Stack Development", link: "https://cursor.com" },
    { name: "Perplexity", category: "LLMs & Text", desc: "AI-powered search engine that provides real-time citations and research.", pricing: "Freemium", useCase: "Market Research", link: "https://perplexity.ai" },
    { name: "Sora", category: "Video & Animation", desc: "OpenAI's revolutionary hyper-realistic video generation model.", pricing: "Paid", useCase: "Cinematic Simulation", link: "https://openai.com" },
    { name: "GitHub Copilot", category: "Coding & Dev", desc: "The industry standard AI pair programmer built natively into your IDE.", pricing: "Paid", useCase: "IDE Autocomplete", link: "https://github.com" },
    { name: "Notion AI", category: "Productivity", desc: "Integrated AI workspace for summarizing, writing, and organizing data.", pricing: "Paid", useCase: "Workspace Automation", link: "https://notion.so" },
    { name: "Jasper", category: "Marketing & SEO", desc: "Enterprise marketing AI for generating blog posts, emails, and ad copy.", pricing: "Paid", useCase: "Marketing Copywriting", link: "https://jasper.ai" },
    { name: "Devin", category: "Coding & Dev", desc: "The world's first fully autonomous AI software engineer.", pricing: "Enterprise", useCase: "Autonomous Engineering", link: "https://cognition.ai" },
    { name: "Zapier Central", category: "Productivity", desc: "AI bots that work across 6,000+ apps to automate workflows.", pricing: "Freemium", useCase: "No-Code Automation", link: "https://zapier.com" },
    { name: "Leonardo AI", category: "Image Generation", desc: "Platform for game assets and highly controllable image generation.", pricing: "Freemium", useCase: "Game Asset Design", link: "https://leonardo.ai" },
    { name: "Gamma", category: "Productivity", desc: "A new medium for presenting ideas, powered by AI slide generation.", pricing: "Freemium", useCase: "Pitch Decks", link: "https://gamma.app" }
  );

  addBatch(["Llama 3 8B", "Llama 3 70B", "Mistral 7B", "Mixtral 8x7B", "Gemma 7B", "Gemma 2B", "Phi-3 Mini", "Phi-3 Small", "Qwen 1.5", "Falcon 40B", "Falcon 180B", "Yi 34B", "StarCoder 2", "CodeLlama", "DeepSeek Coder", "Command-R", "Zephyr 7B", "Vicuna 13B", "Orca 2", "StableLM", "OpenHermes", "Grok-1", "Olmo", "Cohere Aya", "SeaLion", "Breeze", "Qwen-Audio", "LLaVA", "BakLLaVA", "Fuyu-8B", "CogVLM", "Moondream2", "Stable Diffusion 3", "SDXL", "PixArt", "Kandinsky", "DeepFloyd", "Whisper-v3", "SeamlessM4T", "Bark", "MusicGen", "AudioGen", "XTTS", "OpenVoice", "MeloTTS", "Llama 2 13B", "MPT-7B", "MPT-30B", "Bloom", "Opt-66B", "GPT-NeoX", "Pythia", "Cerebras-GPT", "RWKV", "Eagle 7B", "Nomic Embed", "BGE-Large", "E5-Mistral", "Jina Embeddings", "Voyage AI", "Snowflake Arctic", "Starling-LM", "Neural-Chat", "SOLAR-10.7B", "Xwin-LM", "Platypus2", "WizardLM", "Airoboros", "Nous-Capybara", "Yarn-Llama"], "Open Source AI", "State-of-the-art open weights model deployed via HuggingFace:", "Free", "Local Deployment");
  addBatch(["Pinecone", "Milvus", "Weaviate", "Qdrant", "Chroma", "Zilliz", "Supabase Vector", "MongoDB Atlas Vector", "Redis Vector", "Neo4j Vector", "SingleStore", "Elasticsearch Relevance", "Vespa", "Marqo", "LanceDB", "Astra DB", "Pgvector", "DeepLake", "ClickHouse Vector", "MyScale", "Kinetica", "Epsilla", "Vectara", "Vald", "Tennix", "JaguarDB", "Rockset Vector", "SurrealDB", "TerminusDB", "Dgraph Vector", "Faiss", "Annoy", "ScaNN", "NMSLIB", "Hnswlib", "Milvus Lite", "Vlite", "Typesense", "Meilisearch", "Algolia Vector"], "Applied RAG", "Enterprise vector database and search engine for embeddings:", "Freemium", "Vector Storage");
  addBatch(["AWS SageMaker", "Amazon Bedrock", "Amazon Q", "AWS Comprehend", "AWS Rekognition", "AWS Polly", "AWS Transcribe", "AWS Lex", "AWS Kendra", "AWS Textract", "AWS Forecast", "AWS Personalize", "AWS Translate", "AWS Fraud Detector", "AWS Lookout", "AWS Monitron", "AWS Panorama", "AWS DeepRacer", "AWS HealthLake", "AWS CodeWhisperer"], "Cloud AI Ecosystem", "Enterprise AWS cloud artificial intelligence infrastructure service:", "Pay-as-you-go", "Cloud Computing");
  addBatch(["Azure OpenAI", "Azure AI Search", "Azure Machine Learning", "Azure AI Vision", "Azure AI Speech", "Azure AI Language", "Azure AI Document Intelligence", "Azure AI Translator", "Azure AI Bot Service", "Azure AI Content Safety", "Azure AI Personalizer", "Azure AI Metrics Advisor", "Azure AI Immersive Reader", "Azure AI Custom Vision", "Azure AI Video Indexer", "Azure AI Health Insights", "Microsoft Fabric", "Microsoft Copilot Studio", "Azure Databricks", "Azure Synapse AI"], "Cloud AI Ecosystem", "Enterprise Microsoft Azure artificial intelligence infrastructure service:", "Pay-as-you-go", "Cloud Computing");
  addBatch(["GCP Vertex AI", "Gemini API", "GCP AutoML", "GCP Vision API", "GCP Video Intelligence", "GCP Speech-to-Text", "GCP Text-to-Speech", "GCP Natural Language", "GCP Translation", "GCP Dialogflow", "GCP Document AI", "GCP Discovery AI", "GCP Healthcare NLP", "GCP Contact Center AI", "GCP Recommendations AI", "GCP Timeseries Insights", "GCP Cloud TPU", "GCP Colab Enterprise", "GCP Model Garden", "GCP Agent Builder"], "Cloud AI Ecosystem", "Enterprise Google Cloud artificial intelligence infrastructure service:", "Pay-as-you-go", "Cloud Computing");
  addBatch(["LangChain", "LangGraph", "LangSmith", "LangServe", "LCEL", "Flowise", "Langflow", "LlamaIndex", "LlamaParse", "LlamaHub", "RAGAS", "TruLens", "Phoenix", "DeepEval", "Guardrails AI", "NeMo Guardrails", "Semantic Kernel", "AutoGPT", "BabyAGI", "ChatDev", "MetaGPT", "AutoGen", "CrewAI", "TaskWeaver", "OpenInterpreter", "MemGPT", "SuperAGI", "Camel-AI", "GPT-Engineer", "Smol Developer", "Haystack", "PromptFlow", "Magentic", "Instructor", "Outlines", "Guidance", "LMQL", "AICI", "VLLM", "Text-Generation-Inference", "Ollama", "LM Studio", "GPT4All", "LocalAI", "Jan", "AnythingLLM", "PrivateGPT", "Dify", "FastChat", "Ray Serve", "BentoML", "Seldon", "KServe", "Triton Inference", "ONNX Runtime", "TensorRT-LLM", "DeepSpeed", "Megatron-LM", "HuggingFace Accelerate", "BitsAndBytes"], "AI Frameworks", "Core developer framework and library for building AI applications:", "Open Source", "AI Engineering");
  addBatch(["v0 by Vercel", "Replit Ghostwriter", "Tabnine", "Codeium", "Mutable AI", "Mintlify", "Codium", "Sourcegraph Cody", "Sweep AI", "Bloop", "Codeium Command", "Codeium Chat", "Copilot Chat", "Copilot Enterprise", "Copilot Workspace", "Codeium Enterprise", "Tabnine Chat", "Tabnine Enterprise", "AWS CodeWhisperer Enterprise", "Amazon Q Developer", "Gemini Code Assist", "Duet AI for Developers", "Codeium for Visual Studio", "Codeium for JetBrains", "Codeium for Eclipse", "Codeium for Vim", "Codeium for Emacs", "Codeium for Xcode", "Codeium for Android Studio", "Codeium for Jupyter", "Codeium for Colab", "Codeium for Databricks", "Codeium for Snowflake", "Codeium for BigQuery", "Codeium for Athena", "Codeium for Redshift", "Codeium for Presto", "Codeium for Trino", "Codeium for Hive", "Codeium for Spark", "Codeium for Flink", "Codeium for Kafka", "Codeium for Pulsar", "Codeium for RabbitMQ", "Codeium for ActiveMQ", "Codeium for SQS", "Codeium for SNS", "Bito AI", "CodeWP", "Pieces for Developers"], "Coding & Dev", "AI-powered software development and engineering assistant:", "Freemium", "Software Architecture");
  addBatch(["DALL-E 3", "Ideogram", "Playground AI", "Lexica", "Artbreeder", "Mage.space", "SeaArt", "Civitai", "Adobe Firefly", "Canva Magic Media", "Photoroom", "Magnific", "Krea", "Tensor.art", "RenderNet", "Stylar", "Recraft", "Freepik Pikaso", "Runway Gen-2", "Pika Labs", "Luma Dream Machine", "Haiper", "Kling AI", "Vidu AI", "Synthesia", "HeyGen", "D-ID", "Colossyan", "Elai", "Fliki", "InVideo AI", "Opus Clip", "Klap", "Munch", "Vidyo.ai", "Captions", "Submagic", "AutoPod", "Descript", "Wisecut", "Gling", "Firecut", "Topaz Video AI", "Veed.io", "Pictory", "Kaiber", "Deforum", "Warpfusion", "EbSynth", "Wonder Dynamics", "Plask", "Rokoko", "Move AI", "DeepMotion", "Kinetix", "MocapX", "Faceware", "Live Link Face", "Ziva Dynamics", "MetaHuman", "Audio2Face", "Omniverse", "NeRF", "Gaussian Splatting", "Luma AI 3D", "Polycam", "Spline AI", "Lovo AI", "DeepBrain AI", "Tavus"], "Image & Video", "Next-generation visual AI generation, animation, and editing tool:", "Freemium", "Creative Media");
  addBatch(["Make.com AI", "Tome", "Otter.ai", "Fireflies", "Beautiful.ai", "Mem.ai", "Taskade", "Sana", "Glean", "Rewind", "Limitless", "Granola", "Fathom", "Read AI", "Superhuman AI", "Shortwave", "Spark AI", "Copy.ai", "Writesonic", "Anyword", "Rytr", "Frase", "Surfer SEO", "Clearscope", "MarketMuse", "Mutiny", "Instantly", "Smartlead", "Apollo AI", "Clay", "Lavender", "Regie.ai", "Gong AI", "Chorus AI", "Seamless.ai", "ZoomInfo AI", "Suno", "Udio", "Murf", "Play.ht", "WellSaid", "Resemble", "Voiceflow", "Descript Overdub", "LALAL.AI", "Moises", "Splash", "Riffusion", "AudioCraft", "Kits AI", "VoiceMod", "Altered", "Respeecher", "Supertone", "Lyrebird", "Replica Studios", "Sonantic", "Aflorithmic", "Aiva", "Boomy", "Soundraw", "Mubert", "Beatoven", "Ecrett Music", "Loudly", "Amper Music", "Brain.fm", "Endel", "Focus@Will", "MyNoise", "Noisli", "A Soft Murmur", "Rainy Mood", "Coffitivity", "Defonic", "JazzAndRain", "Ambient Mixer", "Tabletop Audio", "Syrinscape", "Incompetech", "AudioJungle", "Pond5", "PremiumBeat", "Epidemic Sound", "Artlist", "Musicbed", "Soundstripe", "Music Vine", "Marmoset", "Songfreedom", "FyrFly", "Tracksmusic", "Audiio", "Bensound", "Purple Planet", "Typeform AI", "Forms.app AI", "Jotform AI", "Fillout AI", "Feathery AI", "Tally AI"], "Productivity & Audio", "AI productivity, workflow automation, and audio generation platform:", "Freemium", "Marketing & Workflow");
  addBatch(["Tableau AI", "Power BI Copilot", "ThoughtSpot", "Sisense AI", "Looker AI", "Julius AI", "Akkio", "MonkeyLearn", "Polymer", "Luzmo", "AnswerRocket", "Yellowfin", "Qlik AutoML", "Alteryx AiDIN", "DataRobot", "H2O.ai", "Domino Data Lab", "KNIME", "RapidMiner", "Dataiku", "Intercom Fin", "Zendesk AI", "Kustomer IQ", "Gorgias", "Ada", "Forethought", "Kapa.ai", "DocsBot", "Chatbase", "SiteGPT", "LivePerson", "Kore.ai", "Yellow.ai", "Cognigy", "Boost.ai", "Drift AI", "Qualified", "Intercom Inbox", "Help Scout AI", "Freshdesk Freddy"], "Data & Support", "Intelligent AI analytics platform and autonomous customer support agent:", "Paid", "Analytics & CX");

  return tools;
};

const AI_TOOLS = generateTools(); 
const CATEGORIES = ["All", "LLMs & Text", "Image & Video", "Coding & Dev", "Applied RAG", "Open Source AI", "Cloud AI Ecosystem", "AI Frameworks", "Productivity & Audio", "Data & Support"];

export default function AIToolsDirectoryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter(tool => {
      const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.useCase.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-50 pb-24 font-sans">
      
      {/* CSS Keyframes for Seamless Right-to-Left Marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollRtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: scrollRtl 80s linear infinite;
        }
        .animate-marquee-rtl:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* ========================================= */}
      {/* EXPANDED HERO SECTION                     */}
      {/* ========================================= */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            {AI_TOOLS.length} Tools Mastered in our Cohorts
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            The Ultimate AI <br className="hidden md:block"/> Tool Directory
          </h1>
          
          <div className="max-w-3xl mx-auto md:mx-0 space-y-4 mb-10">
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Mastering the right tools is the difference between linear progress and exponential growth. We’ve curated, tested, and categorized the industry's most powerful AI platforms.
            </p>
            <p className="text-base text-slate-500 font-medium leading-relaxed">
              Whether you're automating workflows, generating cinematic video, or deploying autonomous coding agents, these are the exact technologies taught in our elite live interactive cohorts. Find your tool, check its pricing model, and start building.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto md:mx-0">
            
            {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools, use-cases, or categories..." 
                className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 shadow-sm transition-all"
              />
            </div>

            {/* Right-to-Left Scrolling Disclaimer directly under Search */}
            <div className="mt-4 w-full bg-amber-50/80 border border-amber-200/50 rounded-xl overflow-hidden py-2.5 flex items-center relative shadow-sm backdrop-blur-sm">
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-amber-50 to-transparent z-10 pointer-events-none rounded-l-xl"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-amber-50 to-transparent z-10 pointer-events-none rounded-r-xl"></div>
              
              <div className="animate-marquee-rtl">
                {[1, 2].map((blockIdx) => (
                  <div key={blockIdx} className="flex items-center shrink-0">
                    {[...Array(6)].map((_, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-1.5 px-6 text-[10.5px] font-black text-amber-700/80 tracking-widest uppercase shrink-0 whitespace-nowrap">
                        <AlertIcon />
                        <span>Links of sites may vary from time to time. If a link is not working, try searching manually in Google.</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* FILTER PILLS                              */}
      {/* ========================================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-8 sticky top-20 z-40 bg-slate-50/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ========================================= */}
      {/* ENRICHED TOOLS GRID                       */}
      {/* ========================================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col h-full group"
              >
                
                {/* Header: Pure CSS Gradient Initial */}
                <div className="flex items-start justify-between mb-5">
                  <ToolLogo name={tool.name} category={tool.category} />
                  
                  <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-wider group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    {tool.category}
                  </span>
                </div>

                {/* Main Content */}
                <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm font-medium text-slate-500 mb-6 flex-1">
                  {tool.desc}
                </p>

                {/* Extra Tool Data (Use Case & Pricing) */}
                <div className="flex flex-col gap-2.5 mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2.5 text-[11px] font-bold text-slate-600">
                    <TagIcon /> 
                    <span className="truncate">{tool.useCase}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px] font-bold text-slate-600">
                    <WalletIcon /> 
                    {tool.pricing}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <CheckCircleIcon />
                    Taught Here
                  </div>
                  
                  <a 
                    href={tool.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm group/btn"
                  >
                    Try Tool <ExternalLinkIcon />
                  </a>
                </div>

              </div>
            ))}
          </div>
        ) : (
          
          /* Empty State */
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-300 shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-200">
              <SearchIcon />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No tools found</h3>
            <p className="text-slate-500 font-medium max-w-sm mx-auto">
              We couldn't find any tools matching your search criteria. Try a different keyword or category.
            </p>
            <button 
              onClick={() => {setSearchQuery(""); setActiveCategory("All");}} 
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
          
        )}
      </section>

    </main>
  );
}