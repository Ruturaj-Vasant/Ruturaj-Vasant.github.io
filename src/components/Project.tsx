import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import DeviceHubIcon from '@mui/icons-material/DeviceHub';
import '../assets/styles/Project.scss';

import multiGpuImg from '../assets/images/mn_scaling.png';
import lekinImg from '../assets/images/Lekin_1.png';
import imagenetImg from '../assets/images/imagenet-performance-benchmark.png';
import aiServiceImg from '../assets/images/MNIST_result-AI-service-in-container-2.png';
import gpuScriptImg from '../assets/images/GPU-creation-through-terraform.png';
import bhumiImg from '../assets/images/bhumi-seva.jpg';
import { trackEvent } from '../analytics';

type WorkItem = {
  title: string;
  // Omitted for private repos; the card then links to extraLink.
  repo?: string;
  // One-line description shown on the card; the full sentence goes in the title attribute.
  short: string;
  summary: string;
  result: string;
  tags: string[];
  // Image is optional; rows without one get a themed icon placeholder.
  image?: string;
  imageAlt?: string;
  // 'contain' suits wide charts that would lose their edges with 'cover'.
  fit?: 'cover' | 'contain';
  position?: string;
  extraLink?: { label: string; href: string };
};

const WORK: WorkItem[] = [
  {
    title: 'LEKIN Lab',
    repo: 'https://github.com/Ruturaj-Vasant/Lekin_Web',
    short: 'Scheduling algorithms in lekinpy for Prof. Pinedo’s LEKIN, run in the browser.',
    summary: 'Implemented job-scheduling algorithms (FCFS, SPT, EDD, WSPT, Johnson’s rule for flow shops) in lekinpy, the Python library for Prof. Pinedo’s LEKIN system, plus a framework for custom algorithms; built schedulekin.com, which runs them in the browser.',
    result: '500-operation problems rescheduled in under 180 ms, entirely in the browser',
    tags: ['Scheduling Algorithms', 'Python', 'Pyodide', 'TypeScript'],
    image: lekinImg,
    imageAlt: 'lekinpy WSPT example with its Gantt chart',
    position: 'left top',
    extraLink: { label: 'Live', href: 'https://schedulekin.com' },
  },
  {
    title: 'Multi-GPU Scaling on Commodity Machines',
    repo: 'https://github.com/Ruturaj-Vasant/cuda-multi-gpu-scaling',
    short: 'When do more GPUs pay off? 1–7 GPUs across 4 machines, no NVLink.',
    summary: 'Measured when more GPUs pay off for PageRank, n-body, stencil, Monte Carlo and MLP training on 1–7 GPUs across 4 machines without NVLink, and built a model that predicts it from one-time hardware probes.',
    result: '2 GPUs: up to 1.96× on large graphs · model predicts time per step within 13%',
    tags: ['CUDA', 'Nsight Systems', 'Python', 'Multi-GPU'],
    image: multiGpuImg,
    imageAlt: 'Chart of multi-GPU speedup over the fastest single GPU, from 2 to 7 GPUs',
    fit: 'contain',
  },
  {
    title: 'ImageNet Training Benchmark',
    repo: 'https://github.com/Ruturaj-Vasant/imagenet-performance-benchmark',
    short: 'One Tiny-ImageNet epoch on an M3 Pro GPU, a cloud CPU and an NVIDIA T4.',
    summary: 'Trained four CNNs for one Tiny-ImageNet epoch with the same script on an Apple M3 Pro GPU, a GCP cloud CPU and an NVIDIA T4, and used roofline modeling to explain the gaps.',
    result: 'T4 14–36× faster than cloud CPU; roofline analysis across 3 devices',
    tags: ['PyTorch', 'Roofline', 'GPU', 'Benchmarking'],
    image: imagenetImg,
    imageAlt: 'Per-model roofline plots across devices',
    position: 'center top',
  },
  {
    title: 'Distributed Heterogeneous Training',
    repo: 'https://github.com/Ruturaj-Vasant/Distributed_Hetrogeneous_Training',
    short: 'ResNet-101 over Tailscale with a gRPC parameter server and Top-K compression.',
    summary: 'Trains ResNet-101 across a Mac (MPS) and a Windows NVIDIA laptop over Tailscale, with a gRPC parameter server, speed-proportional data sharding and Top-K gradient compression.',
    result: 'One ResNet-101 trained across Apple MPS and NVIDIA GPUs',
    tags: ['PyTorch', 'gRPC', 'Distributed Training'],
    extraLink: { label: 'Project Page', href: 'https://ruturaj-vasant.github.io/Distributed_Hetrogeneous_Training/' },
  },
  {
    title: 'AI Service in Container',
    repo: 'https://github.com/Ruturaj-Vasant/AI-Service-in-Container',
    short: 'An MNIST CNN served as a REST API in Docker on Google Kubernetes Engine.',
    summary: 'A REST API that serves an MNIST CNN for inference, packaged in Docker and deployed on Google Kubernetes Engine.',
    result: 'Train-then-serve on GKE: Kubernetes Job → persistent volume → FastAPI',
    tags: ['Kubernetes', 'GKE', 'Docker', 'FastAPI'],
    image: aiServiceImg,
    imageAlt: 'MNIST inference page showing a prediction',
    position: 'center top',
  },
  {
    title: 'GPU Provisioning with Terraform',
    repo: 'https://github.com/Ruturaj-Vasant/GPU_Creation_Script',
    short: 'Terraform and gcloud script that tries GCP zones until a GPU VM is created.',
    summary: 'A GPU listed in a zone can still fail to provision, so this Terraform and gcloud script tries zones one by one and prints a summary table.',
    result: 'Searches GCP zones and provisions the first available GPU VM',
    tags: ['Terraform', 'GCP', 'Bash'],
    image: gpuScriptImg,
    imageAlt: 'Terminal output of the zone search and summary table',
    position: 'left top',
  },
  {
    title: 'Bhumi Seva',
    short: 'Register environmental and heritage projects across India, find volunteers, share tools.',
    summary: 'A community platform where people register environmental and heritage projects across India, find volunteers, share tools and track impact on a live map. Built as a personal project.',
    result: 'Live community platform: projects, volunteers and shared tools on one map',
    tags: ['Next.js', 'Supabase', 'Leaflet'],
    image: bhumiImg,
    imageAlt: 'Bhumi Seva home page',
    position: 'center top',
    extraLink: { label: 'Live', href: 'https://bhumi-seva.vercel.app' },
  },
];

function trackLink(project: string, destination: string, source: string) {
  trackEvent('project_link_click', { project, destination, source });
}

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Selected work</h1>
      <ol className="work-grid">
        {WORK.map((w) => {
          const extra = w.extraLink;
          // Cards without a public repo link to their live site instead.
          const main = w.repo || extra?.href || '#';
          return (
          <li className="work-card" key={w.title}>
            <a
              className="work-media"
              href={main}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => trackLink(w.title, main, 'image')}
            >
              {w.image ? (
                <img
                  src={w.image}
                  alt={w.imageAlt || ''}
                  loading="lazy"
                  className={w.fit === 'contain' ? 'is-contain' : undefined}
                  style={w.position ? { objectPosition: w.position } : undefined}
                />
              ) : (
                <span className="work-placeholder">
                  <DeviceHubIcon className="work-placeholder__icon" />
                </span>
              )}
            </a>

            <div className="work-body">
              <div className="work-head">
                <h2 className="work-title">
                  <a
                    href={main}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackLink(w.title, main, 'title')}
                  >
                    {w.title}
                  </a>
                </h2>
                <div className="work-links">
                  {w.repo && (
                    <a
                      href={w.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${w.title} on GitHub`}
                      title="GitHub"
                      onClick={() => trackLink(w.title, w.repo as string, 'github-icon')}
                    >
                      <GitHubIcon fontSize="small" />
                    </a>
                  )}
                  {extra && (
                    <a
                      href={extra.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${w.title}: ${extra.label}`}
                      title={extra.label}
                      onClick={() => trackLink(w.title, extra.href, extra.label.toLowerCase())}
                    >
                      <LaunchIcon fontSize="small" />
                    </a>
                  )}
                </div>
              </div>
              <div className="work-result">{w.result}</div>
              <p className="work-desc" title={w.summary}>{w.short}</p>
              <ul className="work-tags" aria-label="Technologies">
                {w.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Project;
