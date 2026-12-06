import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import ScienceIcon from '@mui/icons-material/Science';
import '../assets/styles/Project.scss';

import { useState, useEffect, useRef } from "react";
import lekin1 from '../assets/images/Lekin_1.png';
import lekin2 from '../assets/images/Lekin_2.png';
import aiServiceUpload from '../assets/images/MNIST_upload-AI-service-in-container-1.png';
import aiServiceResult from '../assets/images/MNIST_result-AI-service-in-container-2.png';
import imagenetImg from '../assets/images/imagenet-performance-benchmark.png';
import gpuScriptThumb from '../assets/images/GPU-creation-through-terraform.png';
import multiGpuImg from '../assets/images/mn_scaling.png';
import dsGenericThumb from '../assets/images/ds-generic.svg';
import { trackEvent } from '../analytics';

// Generic reusable Slideshow component
export function Slideshow({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images]);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div
      className="slideshow"
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const delta = touchEndX - touchStartX;
        if (delta > 50) prev();
        else if (delta < -50) next();
      }}
    >
      <div className="slideshow-image-wrapper">
        <img
          src={images[index]}
          alt={`Slide ${index + 1}`}
          className="zoom"
        />
      </div>
    </div>
  );
}

function CompactScroller({
  children,
  id,
  ariaLabel = 'Scrollable project cards',
}: {
  children: React.ReactNode;
  id?: string;
  ariaLabel?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateCanScroll = () => {
      setCanScroll(scroller.scrollWidth > scroller.clientWidth + 4);
    };

    updateCanScroll();
    const frame = window.requestAnimationFrame(updateCanScroll);
    window.addEventListener('resize', updateCanScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateCanScroll);
    };
  }, [children]);

  const scrollByPage = (direction: 'left' | 'right') => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const distance = scroller.clientWidth * 0.85;
    scroller.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className={`compact-scroller${canScroll ? ' compact-scroller--controls' : ''}`}>
      {canScroll && (
        <button
          type="button"
          className="compact-scroll-btn compact-scroll-btn--left"
          aria-label={`Scroll ${ariaLabel} left`}
          onClick={() => scrollByPage('left')}
        >
          <ChevronLeftIcon fontSize="small" />
        </button>
      )}
      <div className={`compact-scroll-viewport${canScroll ? ' compact-scroll-viewport--fade' : ''}`}>
        <div ref={scrollerRef} className="compact-grid" id={id}>
          {children}
        </div>
      </div>
      {canScroll && (
        <button
          type="button"
          className="compact-scroll-btn compact-scroll-btn--right"
          aria-label={`Scroll ${ariaLabel} right`}
          onClick={() => scrollByPage('right')}
        >
          <ChevronRightIcon fontSize="small" />
        </button>
      )}
    </div>
  );
}

// Image arrays for slideshows
const lekinImages = [lekin1, lekin2];
const aiServiceImages = [aiServiceUpload, aiServiceResult];

// Stable tab definitions (module-scope to avoid hook deps)
const TAB_DEFS = [
  { id: 'cloud-machine-learning', label: 'GPU, Inference & Infrastructure' },
  { id: 'research-projects', label: 'Research' },
];

function Project() {
  const [showMore, setShowMore] = useState(false);
  const [cloudExpanded, setCloudExpanded] = useState(false);
  const [researchExpanded, setResearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('research-projects');

  useEffect(() => {
    if (window?.location?.hash === '#cloud-machine-learning') {
      setCloudExpanded(true);
    }
    if (window?.location?.hash === '#research-projects') {
      setResearchExpanded(true);
    }
    const hash = window?.location?.hash?.replace('#','');
    if (hash && TAB_DEFS.some(t => t.id === hash)) {
      setActiveTab(hash);
    }
  }, []);

  // Mobile: auto-expand sections for simpler UX (keep Cloud collapsed by default)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setResearchExpanded(true);
    }
  }, []);

  useEffect(() => {
    // Scrollspy: highlight tab based on section visibility
    const headers = TAB_DEFS.map(t => document.getElementById(t.id)).filter(Boolean) as Element[];
    if (!('IntersectionObserver' in window) || headers.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (TAB_DEFS.some(t => t.id === id)) {
            setActiveTab(id);
          }
        }
      })
    }, { root: null, rootMargin: '-45% 0% -45% 0%', threshold: 0 });
    headers.forEach(h => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80; // account for navbar + sticky tabs
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const onTabClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActiveTab(id);
    window.history.replaceState(null, '', `#${id}`);
    scrollToSection(id);
  };

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const max = TAB_DEFS.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      let next = idx;
      if (e.key === 'ArrowRight') next = (idx + 1) % max;
      if (e.key === 'ArrowLeft') next = (idx - 1 + max) % max;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = max - 1;
      const t = TAB_DEFS[next];
      setActiveTab(t.id);
      scrollToSection(t.id);
      window.history.replaceState(null, '', `#${t.id}`);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const t = TAB_DEFS[idx];
      setActiveTab(t.id);
      scrollToSection(t.id);
      window.history.replaceState(null, '', `#${t.id}`);
    }
  };

  return(
    <div className="projects-container" id="projects">
        <h1>Projects</h1>
        {/* Sticky scroll-aware tablist */}
        <div className="section-nav" role="tablist" aria-label="Project sections">
          {TAB_DEFS.map((t, idx) => (
            <a
              key={t.id}
              id={`tab-${t.id}`}
              href={`#${t.id}`}
              role="tab"
              aria-controls={t.id}
              aria-selected={activeTab === t.id}
              tabIndex={activeTab === t.id ? 0 : -1}
              className={`chip${activeTab === t.id ? ' is-active' : ''}`}
              onClick={(e) => onTabClick(e, t.id)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
            >
              {t.label}
            </a>
          ))}
        </div>

        {/* GPU, Inference & Infrastructure Section */}
        <div id="cloud-machine-learning" className="section-header section-header--accent">
          <div className="section-title">
            <CloudQueueIcon fontSize="small" />
            <span>GPU, Inference &amp; Infrastructure</span>
          </div>
          <button
            type="button"
            className="section-toggle"
            aria-expanded={cloudExpanded}
            aria-controls="cloud-ml-section-content"
            onClick={() =>
              setCloudExpanded(v => {
                const next = !v;
                trackEvent('section_toggle', {
                  section: 'cloud-machine-learning',
                  state: next ? 'expanded' : 'collapsed',
                  source: 'toggle'
                });
                return next;
              })
            }
          >
            {cloudExpanded ? (
              <>
                Collapse <ExpandLessIcon fontSize="small" />
              </>
            ) : (
              <>
                Expand <ExpandMoreIcon fontSize="small" />
              </>
            )}
          </button>
        </div>
        <p className="section-subtitle">GPU scaling, distributed training, benchmarking and cloud GPU infrastructure.</p>

        {!cloudExpanded && (
          <CompactScroller ariaLabel="GPU, inference and infrastructure projects">
            {/* Compact Card: Multi-GPU Scaling */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setCloudExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCloudExpanded(true); }}}
              aria-label="Expand GPU, Inference &amp; Infrastructure"
            >
              <div className="compact-thumb">
                <img src={multiGpuImg} alt="Multi-GPU scaling results chart" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">Multi-GPU Scaling on Commodity Machines</h3>
                <p className="compact-summary">1–7 GPUs across 4 machines without NVLink; a model that predicts when more GPUs pay off.</p>
              </div>
            </div>

            {/* Compact Card: Distributed Heterogeneous Training */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setCloudExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCloudExpanded(true); }}}
              aria-label="Expand GPU, Inference &amp; Infrastructure"
            >
              <div className="compact-thumb">
                <img src={dsGenericThumb} alt="Distributed Heterogeneous Training thumbnail" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">Distributed Heterogeneous Training</h3>
                <p className="compact-summary">ResNet-101 across a Mac (MPS) and an NVIDIA laptop with a gRPC parameter server.</p>
              </div>
            </div>

            {/* Compact Card: ImageNet Benchmark */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setCloudExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCloudExpanded(true); }}}
              aria-label="Expand GPU, Inference &amp; Infrastructure"
            >
              <div className="compact-thumb">
                <img src={imagenetImg} alt="ImageNet Performance Benchmark thumbnail" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">ImageNet Performance Benchmark</h3>
                <p className="compact-summary">Tiny-ImageNet training on M3 Pro, cloud CPU and T4, with roofline modeling.</p>
              </div>
            </div>

            {/* Compact Card: GPU Creation through Terraform */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setCloudExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCloudExpanded(true); }}}
              aria-label="Expand GPU, Inference &amp; Infrastructure"
            >
              <div className="compact-thumb">
                <img src={gpuScriptThumb} alt="GPU Creation through Terraform thumbnail" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">GPU Creation through Terraform</h3>
                <p className="compact-summary">Terraform and gcloud script that finds a zone with a free T4 and provisions a VM.</p>
              </div>
            </div>

            {/* Compact Card: AI Service in Container */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setCloudExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCloudExpanded(true); }}}
              aria-label="Expand GPU, Inference &amp; Infrastructure"
            >
              <div className="compact-thumb">
                <img src={aiServiceUpload} alt="AI Service in Container upload screenshot" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">AI Service in Container</h3>
                <p className="compact-summary">REST model-inference API in Docker, trained and served on GKE.</p>
              </div>
            </div>
          </CompactScroller>
        )}

        {cloudExpanded && (
          <div className="projects-grid" id="cloud-ml-section-content">
            {/* Multi-GPU Scaling on Commodity Machines */}
            <div className="project">
              <div className="media-frame">
                <img src={multiGpuImg} alt="Multi-GPU scaling results chart" className="zoom" />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/cuda-multi-gpu-scaling"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'Multi-GPU Scaling on Commodity Machines', destination: 'https://github.com/Ruturaj-Vasant/cuda-multi-gpu-scaling' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  Multi-GPU Scaling on Commodity Machines
                </a>
              </h2>
              <p>
                Measured when a second GPU pays off on commodity hardware. PageRank, n-body, stencil, Monte Carlo and MLP training ran on 1–7 GPUs across 4 machines and 4 GPU generations, over 1 Gb/s Ethernet with no NVLink. With 2 GPUs, PageRank ran up to 1.96× faster per step on large graphs and slower on small ones. An analytical model built from one-time hardware probes predicts time per step within 13% across machines. In blind tests it stayed within 4% (training) and 13% (n-body).
              </p>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">GPU</span> <span className="tag category">Distributed Systems</span> <span className="tag category">Performance</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">CUDA</span> <span className="tag tech">C++</span> <span className="tag tech">cuBLAS</span> <span className="tag tech">Nsight Systems</span> <span className="tag tech">Python</span></p>
              </div>
            </div>

            {/* Distributed Heterogeneous Training */}
            <div className="project">
              <div className="media-frame">
                <img src={dsGenericThumb} alt="Distributed Heterogeneous Training thumbnail" className="zoom" />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/Distributed_Hetrogeneous_Training"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'Distributed Heterogeneous Training', destination: 'https://github.com/Ruturaj-Vasant/Distributed_Hetrogeneous_Training' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  Distributed Heterogeneous Training
                </a>
              </h2>
              <p>
                Trains ResNet-101 across a Mac (MPS) and a Windows laptop with an NVIDIA GPU, connected over Tailscale. A gRPC parameter server holds the model. Data is sharded in proportion to each device’s benchmarked speed, and Top-K compression shrinks the gradients sent over the network.
              </p>
              <p>
                <strong>Project Page:</strong>
                <a
                  href="https://ruturaj-vasant.github.io/Distributed_Hetrogeneous_Training/"
                  target="_blank"
                  rel="noreferrer"
                  className="tag category"
                  style={{ textDecoration: 'none', marginLeft: '0.5rem' }}
                  onClick={() => trackEvent('project_link_click', { project: 'Distributed Heterogeneous Training', destination: 'https://ruturaj-vasant.github.io/Distributed_Hetrogeneous_Training/', source: 'secondary-link' })}
                >
                  View Project Page
                </a>
              </p>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">Distributed Systems</span> <span className="tag category">Machine Learning</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">PyTorch</span> <span className="tag tech">gRPC</span> <span className="tag tech">Tailscale</span> <span className="tag tech">MPS</span> <span className="tag tech">CUDA</span> <span className="tag tech">Python</span></p>
              </div>
            </div>

            {/* ImageNet Performance Benchmark */}
            <div className="project">
              <div className="media-frame">
                <img src={imagenetImg} alt="ImageNet Performance Benchmark thumbnail" className="zoom" />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/imagenet-performance-benchmark"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'ImageNet Performance Benchmark', destination: 'https://github.com/Ruturaj-Vasant/imagenet-performance-benchmark' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  ImageNet Performance Benchmark
                </a>
              </h2>
              <p>
                Trained ResNet-18, ResNet-50, MobileNetV2 and SqueezeNet 1.1 for one Tiny-ImageNet epoch with the same script on an Apple M3 Pro GPU, a cloud CPU (GCP e2-standard-4) and an NVIDIA Tesla T4. The T4 was 14–36× faster than the cloud CPU and 1.9–2.9× faster than the M3 Pro. Roofline modeling shows why: models with low arithmetic intensity gain the least.
              </p>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">Machine Learning</span> <span className="tag category">Benchmark</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">Python</span> <span className="tag tech">PyTorch</span> <span className="tag tech">Roofline Modeling</span> <span className="tag tech">GPU</span></p>
              </div>
            </div>

            {/* GPU Creation through Terraform */}
            <div className="project">
              <div className="media-frame">
                <img src={gpuScriptThumb} alt="GPU Creation through Terraform thumbnail" className="zoom" />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/GPU_Creation_Script"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'GPU Creation through Terraform', destination: 'https://github.com/Ruturaj-Vasant/GPU_Creation_Script' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  GPU Creation through Terraform
                </a>
              </h2>
              <p>
                A T4 can be listed in a zone and still fail to provision. This Terraform and gcloud script scans regions and zones, finds the ones that offer the GPU, and tries them one by one until a T4 GPU VM is created. It ends with a summary table.
              </p>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">Cloud</span> <span className="tag category">Automation</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">Terraform</span> <span className="tag tech">gcloud</span> <span className="tag tech">Bash</span> <span className="tag tech">GCP</span> <span className="tag tech">GPU</span></p>
              </div>
            </div>

            {/* AI Service in Container */}
            <div className="project">
              <div className="media-frame">
                <Slideshow images={aiServiceImages} />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/AI-Service-in-Container"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'AI Service in Container', destination: 'https://github.com/Ruturaj-Vasant/AI-Service-in-Container' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  AI Service in Container
                </a>
              </h2>
              <p>
                A REST model-inference API in Docker, deployed on GKE. A Kubernetes Job trains an MNIST CNN and saves the weights to a persistent volume. A FastAPI Deployment loads the model and serves predictions, with a small upload page.
              </p>
              <div className="compact-actions" style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a className="mini-chip" href={aiServiceUpload} target="_blank" rel="noreferrer">Open Upload Image</a>
                <a className="mini-chip" href={aiServiceResult} target="_blank" rel="noreferrer">Open Result Image</a>
              </div>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">Cloud</span> <span className="tag category">AI</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">Docker</span> <span className="tag tech">Kubernetes (GKE)</span> <span className="tag tech">FastAPI</span> <span className="tag tech">PyTorch</span></p>
              </div>
            </div>
          </div>
        )}

        {/* Research Section */}
        <div id="research-projects" className="section-header section-header--accent">
          <div className="section-title">
            <ScienceIcon fontSize="small" />
            <span>Research</span>
          </div>
          <button
            type="button"
            className="section-toggle"
            aria-expanded={researchExpanded}
            aria-controls="research-section-content"
            onClick={() =>
              setResearchExpanded(v => {
                const next = !v;
                trackEvent('section_toggle', {
                  section: 'research-projects',
                  state: next ? 'expanded' : 'collapsed',
                  source: 'toggle'
                });
                return next;
              })
            }
          >
            {researchExpanded ? (
              <>
                Collapse <ExpandLessIcon fontSize="small" />
              </>
            ) : (
              <>
                Expand <ExpandMoreIcon fontSize="small" />
              </>
            )}
          </button>
        </div>
        {/* Subtitle intentionally removed */}

        {!researchExpanded && (
          <CompactScroller ariaLabel="Research projects">
            {/* Compact: LEKIN Lab */}
            <div
              className="compact-card interactive"
              role="button"
              tabIndex={0}
              onClick={() => setResearchExpanded(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setResearchExpanded(true); }}}
              aria-label="Expand Research"
            >
              <div className="compact-thumb">
                <img src={lekin1} alt="LEKIN Lab (schedulekin.com)" />
              </div>
              <div className="compact-content">
                <h3 className="compact-title">LEKIN Lab (schedulekin.com)</h3>
                <p className="compact-summary">lekinpy and a browser scheduling workbench for Prof. Pinedo’s LEKIN project.</p>
              </div>
            </div>
          </CompactScroller>
        )}

        {researchExpanded && (
          <div className="projects-grid" id="research-section-content">
            {/* LEKIN Lab (schedulekin.com) */}
            <div className="project">
              <div className="media-frame">
                <Slideshow images={lekinImages} />
              </div>
              <h2>
                <a
                  href="https://github.com/Ruturaj-Vasant/Lekin_Web"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'LEKIN Lab (schedulekin.com)', destination: 'https://github.com/Ruturaj-Vasant/Lekin_Web' })}
                  style={{
                    verticalAlign: 'middle',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  LEKIN Lab (schedulekin.com)
                </a>
              </h2>
              <p>
                Built for Prof. Michael Pinedo’s LEKIN scheduling project at NYU Stern. lekinpy is the Python library for LEKIN, now in his official repo and on PyPI, with FCFS, SPT, EDD, WSPT and Johnson’s rule. schedulekin.com runs lekinpy in the browser through Pyodide in a Web Worker, with no backend. You edit schedules on a Gantt chart and 7 metrics update live. An Algorithm Studio runs custom Python algorithms. Once warm, problems of up to 500 operations reschedule in under 180 ms.
              </p>
              <p>
                <strong>Live Site:</strong>
                <a
                  href="https://schedulekin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="tag category"
                  style={{ textDecoration: 'none', marginLeft: '0.5rem' }}
                  onClick={() => trackEvent('project_link_click', { project: 'LEKIN Lab (schedulekin.com)', destination: 'https://schedulekin.com', source: 'secondary-link' })}
                >
                  Visit schedulekin.com
                </a>
              </p>
              <div className="tags">
                <p><strong>Categories:</strong> <span className="tag category">Academic</span> <span className="tag category">Systems</span> <span className="tag category">Research</span></p>
                <p><strong>Technologies:</strong> <span className="tag tech">Python</span> <span className="tag tech">TypeScript</span> <span className="tag tech">Next.js</span> <span className="tag tech">Pyodide</span> <span className="tag tech">Web Workers</span> <span className="tag tech">Scheduling Algorithms</span></p>
              </div>
            </div>
          </div>
        )}

        <div className="show-more">
          <button
            type="button"
            className="show-more__btn"
            onClick={() => setShowMore(v => !v)}
          >
            {showMore ? 'Show Less' : 'Show More'}
          </button>
        </div>

        {showMore && (
          <div className="projects-grid more-grid">
            {/* Additional items can be added here as the portfolio grows */}
          </div>
        )}
    </div>
  );
}

export default Project;
