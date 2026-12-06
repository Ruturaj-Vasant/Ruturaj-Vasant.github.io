import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';


function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                {/* 
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>I have built a diverse array of web applications from scratch using modern technologies such as React and Flask. I have a strong proficiency in the SDLC process and frontend + backend development.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>DevOps & Automation</h3>
                    <p>Once the application is built, I help clients set up DevOps testing, CI/CD pipelines, and deployment automation to support the successful Go-Live.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>GenAI & LLM</h3>
                    <p>Stay relevant in the market by leveraging the latest AI models in your projects. I have professional experience building enterprise grade GenAI-enabled solutions to empower intelligent decision making.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
                */}

                <div className="skill">
                  <FontAwesomeIcon icon={faReact} size="3x"/>
                  <h3>GPU &amp; LLM Inference</h3>
                  <p>
                    I fine-tune and serve open-weight LLMs and measure how they run on real GPUs. I profile CUDA code, compare precisions, and test when adding GPUs pays off and when it doesn't.
                  </p>
                  <div className="flex-chips">
                    <span className="chip-title">Tech Stack:</span>
                    {[
                      "CUDA", "Nsight Systems", "vLLM", "PyTorch", "Quantization (bf16/fp8/4-bit)",
                      "LoRA", "Unsloth", "Hugging Face", "Slurm", "Multi-GPU", "A100", "Roofline Modeling"
                    ].map((label, index) => (
                      <Chip key={index} className='chip' label={label} />
                    ))}
                  </div>
                </div>

                <div className="skill">
                  <FontAwesomeIcon icon={faDocker} size="3x"/>
                  <h3>Performance &amp; Capacity Engineering</h3>
                  <p>
                    I load test distributed systems, find the bottlenecks, and size the infrastructure they need. I have validated p95/p99 SLOs at peak load and built capacity models for $5M+ of lab infrastructure.
                  </p>
                  <div className="flex-chips">
                    <span className="chip-title">Tech Stack:</span>
                    {[
                      "Load Testing", "SLO (p95/p99)", "Capacity Planning", "Bottleneck Analysis",
                      "Locust", "JMeter", "BlazeMeter", "Go", "Python", "Datadog", "Splunk",
                      "PostgreSQL", "Redis", "Kafka", "Microservices"
                    ].map((label, index) => (
                      <Chip key={index} className='chip' label={label} />
                    ))}
                  </div>
                </div>

                <div className="skill">
                  <FontAwesomeIcon icon={faPython} size="3x"/>
                  <h3>Cloud Infrastructure &amp; Leadership</h3>
                  <p>
                    I tune Kubernetes workloads, automate cloud infrastructure, and cut cloud costs. I grew a performance team from 5 to 23 engineers and ran client POCs for 20+ enterprise projects.
                  </p>
                  <div className="flex-chips">
                    <span className="chip-title">Core Skills:</span>
                    {[
                      "Kubernetes (requests/limits, HPA)", "Docker", "Terraform", "GCP", "Microsoft Azure",
                      "Azure DevOps", "CI/CD", "Cost Optimization", "Team Leadership", "Client POCs",
                      "Stakeholder Management"
                    ].map((label, index) => (
                      <Chip key={index} className='chip' label={label} />
                    ))}
                  </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
