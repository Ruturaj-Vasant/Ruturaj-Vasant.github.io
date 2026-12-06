import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  // Removed expanded state logic

  // Timeline data
  const timelineData = [
    {
      title: "Research Assistant",
      subtitle: "NYU Stern School of Business",
      date: "May 2026 - Present",
      description: "Brought the LEKIN scheduling algorithms to the browser with schedulekin.com, built for Prof. Michael Pinedo's LEKIN project. It runs lekinpy through Pyodide in a Web Worker, with no backend, and an Algorithm Studio runs custom Python algorithms. Users edit schedules on a Gantt chart and see 7 metrics recalculate live. Once warm, problems of up to 500 operations reschedule in under 180 ms.",
      tech: "Scheduling Algorithms · Python · Pyodide · TypeScript · Benchmarking",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Research",
    },
    {
      title: "Research Assistant",
      subtitle: "Wilf Family Department of Politics, NYU",
      date: "Apr 2025 - May 2026",
      description: "Fine-tuned and served open-weight LLMs (Qwen3/3.5, 4B to 14B) with vLLM on A100 and RTX 4070 GPUs for structured data extraction from long documents. vLLM ran about 25× faster than plain Hugging Face generation on the same GPU. On an A100, one extraction took 0.30 s (4B), 0.51 s (9B) and 1.3 s (14B). 4-bit kept the same accuracy (255 vs. 254 of 295) at 5.65 GB peak memory.",
      tech: "vLLM · PyTorch · LoRA · Unsloth · Quantization · Slurm · A100",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Research",
    },
    {
      title: "Research Assistant",
      subtitle: "NYU Stern School of Business",
      date: "Apr 2025 - Oct 2025",
      description: "Implemented job-scheduling algorithms (FCFS, SPT, EDD, WSPT, Johnson's rule) in lekinpy, the Python library for Prof. Michael Pinedo's LEKIN scheduling system. Added a custom-algorithm framework, a regression testbed and a CLI. lekinpy is now in his official repo and on PyPI.",
      tech: "Scheduling Algorithms · Python · Operations Research · Testing",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Research",
    },
    {
      title: "Engagement Ambassador",
      subtitle: "New York University",
      date: "Sep 2024 - Mar 2025",
      tech: "Student Engagement · Communication · Event Support",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Leadership",
    },
    {
      title: "Software Developer",
      subtitle: "Avaya",
      date: "Feb 2023 - May 2024",
      description: "Performance and capacity engineering for 22 microservices. Raised throughput 375% and validated p95/p99 SLOs at peak load. Built load frameworks in Go, Python and Locust that simulate 100K+ chat and 20K+ voice interactions an hour. Built capacity models for $5M+ of lab infrastructure. An Azure lab migration saved about $5K a month, and Datadog log tuning saved $64.2K in 3 weeks. Tuned Kubernetes requests, limits and HPA across 35+ critical issues, and resolved 70+ bottlenecks, including Postgres lag and Redis and Kafka imbalance.",
      tech: "Go · Python · Locust · Kubernetes · Azure · Datadog · Splunk · Postgres · Redis · Kafka",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Industry",
    },
    {
      title: "Lead Performance Engineer",
      subtitle: "Zensoft Services",
      date: "Jul 2022 - Jan 2023",
      description: "Led performance engineering and client POCs across 20+ enterprise PwC projects. Grew the team from 5 to 23 engineers and cut onboarding from 1.5 months to 1 month. Cut Azure DevOps deployments from 1 h 45 min to 25 min, and cut BlazeMeter test setup from 30–45 min to 1 min with a YAML pipeline.",
      tech: "Azure DevOps · BlazeMeter · YAML · CI/CD · Team Leadership · Client POCs",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Industry",
    },
    {
      title: "Performance Engineer",
      subtitle: "Zensoft Services",
      date: "Sep 2020 - Jun 2022",
      description: "Performance engineering for enterprise PwC client projects. Improved response times by up to 500% and scaled user concurrency 10×. Cut client-side latency 90% through caching and file-size reduction, and raised infrastructure utilization 30%.",
      tech: "JMeter · Locust · Workload Modeling · Capacity Planning · Caching",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Industry",
    },
    {
      title: "Performance Test Engineer",
      subtitle: "Zensoft Services",
      date: "Jun 2019 - Aug 2020",
      description: "Performance testing for enterprise PwC client projects. Shift-right testing cut performance test cycles 25%, saving a day per sprint.",
      tech: "JMeter · Load Testing · Shift-Right Testing · Scripting",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Industry",
    },
    {
      title: "Cultural Head",
      subtitle: "MIT, Pune",
      date: "Jun 2015 - Jul 2019",
      // description: "Team Leadership, Project Management, Event Planning",
      description: "Led a 200+ member team to deliver 15+ large-scale cultural events. Won 15+ awards for Light Art, Sand Art, Mime Plays. Performed at TEDx Pune, IITB Mood Indigo. Managed event logistics, finances, and cross-functional recruitment for creative campaigns and performances.",
      tech: "Team Leadership · Project Management · Event Planning",
      icon: <FontAwesomeIcon icon={faBriefcase} />,
      category: "Leadership",
    },
  ];

  // Removed handleToggle function

  return (
    <div className="timeline-root">
      <div id="history">
        <div className="items-container">
          <h1>Career History</h1>
          <VerticalTimeline>
            {timelineData.map((item, idx) => (
              <VerticalTimelineElement
                key={idx}
                className="vertical-timeline-element--work"
                date={item.date}
                iconStyle={{ background: '#5000ca', color: '#fff' }}
                icon={item.icon}
              >
                <div>
                  <div className="timeline-header">
                    <h3 className="vertical-timeline-element-title">{item.title}</h3>
                    <span className="timeline-tag">{item.category}</span>
                  </div>
                  <h4 className="vertical-timeline-element-subtitle">{item.subtitle}</h4>
                  {item.tech && <p className="timeline-tech">{item.tech}</p>}
                  {item.description && (
                    <p className="timeline-description">
                      {item.description}
                    </p>
                  )}
                </div>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>
    </div>
  );
}

export default Timeline;