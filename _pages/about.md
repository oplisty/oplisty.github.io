---
permalink: /
layout: research-home
title: Zepeng Lin
excerpt: "Embodied AI and robot learning at South China University of Technology. Research, publications, projects, and notes by Zepeng Lin."
stylesheets:
  - /assets/css/research-home.css
redirect_from:
  - /about/
  - /about.html
---
<section class="intro" aria-labelledby="name">
  <div class="intro-copy">
    <h1 id="name">{{ site.author.name }}<span class="spark" aria-hidden="true">✦</span></h1>
    <p>I'm a sophomore at <a href="https://www.scut.edu.cn/new/">{{ site.author.employer }}</a>. I study <strong>embodied AI</strong>, with a focus on scaling simulation data and closing the sim-to-real gap in robot learning.</p>
    <p>Feel free to reach out about collaborations or opportunities.</p>
    <div class="contact-links">
      <a href="mailto:{{ site.author.email }}"><i class="fas fa-envelope" aria-hidden="true"></i>Email</a>
      <a href="{{ site.author.googlescholar | escape }}"><i class="fas fa-graduation-cap" aria-hidden="true"></i>Google Scholar</a>
      <a href="https://github.com/oplisty"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
    </div>
  </div>
  <img class="intro-art" src="{{ '/images/robot-at-sunset.webp' | relative_url }}" alt="A little robot watching the sunset over the mountains" fetchpriority="high">
</section>

<section class="updates" aria-labelledby="news">
  <h2 id="news">News</h2>
  <ul class="timeline">
    <li><time datetime="2026-12">Dec 2026</time><span>🎉🎉🥉 Our team placed <strong>3rd worldwide in the finals</strong> of <a href="https://robosyn-bench.net/" target="_blank" rel="noopener noreferrer">RoboSynChallenge @ NeurIPS 2026</a>.</span></li>
    <li><time datetime="2026-05">May 2026</time><span>Our paper <a href="https://arxiv.org/abs/2603.08652">CoCo</a> was accepted to <strong>ECCV 2026</strong>.</span></li>
    <li><time datetime="2025-11">Nov 2025</time><span>I won <strong>first prize</strong> in <a href="https://www.cms.org.cn/Home/comp/comp_details/id/1434.html">The Chinese Mathematics Competitions for College Students</a> (Top 6%).</span></li>
  </ul>
  <details class="older-news">
    <summary><span class="expand-label">View all</span><span class="collapse-label">Show less</span> <i class="fas fa-chevron-down" aria-hidden="true"></i></summary>
    <ul class="timeline">
      <li><time datetime="2025-05">May 2025</time><span>I received the Meritorious Winner award in the <a href="https://www.comap.com/contests/mcm-icm">Mathematical Contest in Modeling</a> (Top 6%).</span></li>
      <li><time datetime="2024-09">Sep 2024</time><span>I began my studies at SCUT.</span></li>
    </ul>
  </details>
</section>


<!-- Publications
--------------
<button class="pub-button active" onclick="filterPublications(event, 'all')">Core Publications</button>
<button class="pub-button" onclick="filterPublications(event, 'list')">Full Publications List</button>

(* equal contribution · &dagger; corresponding author · &Dagger; project leader)

<div id="core-publications" class="publication-view" data-publication-view="core">
<div class="publication-card" data-category="all"> 
  <div style="display: flex; align-items: center;">
    <div class="pub-media-rotator" data-interval="4000" style="position: relative; width: 320px; height: 180px; margin-right: 20px; border-radius: 8px; overflow: hidden; flex: 0 0 auto;"> 
      <img src="images/sleep.png" alt="SleepFormer" style="width: 320px; height: 180px; object-fit: contain; display: block; margin: 0 auto;"> 
    </div> 
    <div>
      <strong>SleepFormer: Towards Fully Autonomous Deadline Extension via Large Language Models</strong><br>
      <i style="font-size: 13px;">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </i><br> 
      We present SleepFormer, the first framework capable of automatically generating convincing excuses for missed deadlines, skipped meetings, and unfinished experiments.
      <br> 
      <b><i style="color:#83a1c7;">ACL 3026 Oral &nbsp;
      </i></b> 
      <a href=""><em>[arXiv]</em></a> 
      <a href=""><em>[code]</em></a> 
    </div>
  </div> 
</div>


<div class="publication-card" data-category="all"> 
  <div style="display: flex; align-items: center;">
    <div class="pub-media-rotator" data-interval="4000" style="position: relative; width: 320px; height: 180px; margin-right: 20px; border-radius: 8px; overflow: hidden; flex: 0 0 auto;"> 
      <img src="images/gpu.png" alt="GPU Study" style="width: 320px; height: 180px; object-fit: contain; display: block; margin: 0 auto;"> 
    </div> 
    <div>
      <strong>Are GPUs Emotionally Stable? A Large-Scale Empirical Study Under 24/7 Training Stress</strong><br>
      <i style="font-size: 13px;">
        NVIDIA RTX 9090*,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su*</strong>
        </a>,
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang&dagger;</strong>
        </a>.
      </i><br> 
      We conduct the first psychological evaluation of modern GPUs under extreme training conditions. Results reveal that 87% of devices exhibit symptoms of burnout after repeated "just one more epoch" requests.
      <br> 
      <b><i style="color:#83a1c7;">ICLR 3026 &nbsp;
      </i></b> 
      <a href=""><em>[arXiv]</em></a> 
      <a href=""><em>[code]</em></a> 
    </div>
  </div> 
</div>

<div class="publication-card" data-category="all"> 
  <div style="display: flex; align-items: center;">
    <div class="pub-media-rotator" data-interval="4000" style="position: relative; width: 320px; height: 180px; margin-right: 20px; border-radius: 8px; overflow: hidden; flex: 0 0 auto;"> 
      <img src="images/noodle.png" alt="Noodle Study" style="width: 320px; height: 180px; object-fit: contain; display: block; margin: 0 auto;"> 
    </div> 
    <div>
      <strong>Instant Noodles as a Scalable Training Infrastructure for Graduate Students</strong><br>
      <i style="font-size: 13px;">
        Noodles&Dagger;,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su*</strong>
        </a>,
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang&dagger;</strong>
        </a>.
      </i><br> 
      We introduce Noodle-Scaling Law, showing that research productivity increases logarithmically with instant noodle consumption before collapsing catastrophically at 3 a.m.
      <br> 
      <b><i style="color:#83a1c7;">ICML 3026 &nbsp;
      </i></b> 
      <a href=""><em>[arXiv]</em></a> 
      <a href=""><em>[code]</em></a> 
    </div>
  </div> 
</div>

</div>


<div id="full-publications" class="publication-view" data-publication-view="list" hidden>
  <ul class="full-publication-list">
    <li>
      <span class="pub-list-badge">ACL 3030</span>
      <span class="pub-list-title">SleepFormer v5: Towards Fully Autonomous Deadline Extension via Large Language Models</span><br>
      <span class="pub-list-authors">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-note">Oral.</span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ACL 3029</span>
      <span class="pub-list-title">SleepFormer v4: Towards Fully Autonomous Deadline Extension via Large Language Models</span><br>
      <span class="pub-list-authors">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-note">Oral.</span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ACL 3028</span>
      <span class="pub-list-title">SleepFormer v3: Towards Fully Autonomous Deadline Extension via Large Language Models</span><br>
      <span class="pub-list-authors">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-note">Oral.</span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ACL 3027</span>
      <span class="pub-list-title">SleepFormer v2: Towards Fully Autonomous Deadline Extension via Large Language Models</span><br>
      <span class="pub-list-authors">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-note">Oral.</span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ACL 3026</span>
      <span class="pub-list-title">SleepFormer: Towards Fully Autonomous Deadline Extension via Large Language Models</span><br>
      <span class="pub-list-authors">
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang</strong>
        </a>,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-note">Oral.</span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ICLR 3026</span>
      <span class="pub-list-title">Are GPUs Emotionally Stable? A Large-Scale Empirical Study Under 24/7 Training Stress</span><br>
      <span class="pub-list-authors">
        NVIDIA RTX 9090*,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su*</strong>
        </a>,
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
    <li>
      <span class="pub-list-badge">ICML 3026</span>
      <span class="pub-list-title">Instant Noodles as a Scalable Training Infrastructure for Graduate Students</span><br>
      <span class="pub-list-authors">
        Noodles&Dagger;,
        <a href="https://selen-suyue.github.io/" target="_blank">
          <strong>Yue Su*</strong>
        </a>,
        <a href="https://wd7ang.github.io" target="_blank">
          <strong>Weidong Tang&dagger;</strong>
        </a>.
      </span>
      <span class="pub-list-links"><a href="">[arXiv]</a><a href="">[code]</a></span>
    </li>
  </ul>
</div>
-->


<h2 class="publication-tabs-heading">
  <span class="publication-tabs" role="tablist" aria-label="Research and publications">
    <button type="button" id="selected-research" role="tab" aria-controls="selected-research-panel" aria-selected="true">Selected Research</button>
    <span aria-hidden="true">/</span>
    <button type="button" id="publications" role="tab" aria-controls="publications-panel" aria-selected="false" tabindex="-1">All Publications</button>
  </span>
</h2>
<div class="selected-research publication-view" id="selected-research-panel" role="tabpanel" aria-labelledby="selected-research" tabindex="0">
{% include embodiedsmith-card.html featured=true %}
{% include robosynchallenge-card.html %}
</div>

<div class="publication-view" id="publications-panel" role="tabpanel" aria-labelledby="publications" tabindex="0" hidden>
<p class="card-scroll-hint" id="publications-scroll-hint">3 publications · Scroll to explore ↓</p>
<div id="publications-list" class="two-card-scroll" tabindex="0" role="region" aria-labelledby="publications" aria-describedby="publications-scroll-hint">
<div class="publication-card">
  <div class="work-row">
    <div class="pub-media-rotator">
      <img src="images/stableworld-teaser.png" alt="Stable World teaser">
    </div>
    <div>
      <strong>DreamTamer: From Lucky Samples to Reliable Futures in Action-Conditioned World Models</strong><br>
      <i class="authors">
        Haobo Li, Yanhong Zeng, Zeyu Lou,
        <a href="https://oplisty.github.io/" target="_blank"><strong>Zepeng Lin</strong></a>,
        Haoran Qian, Qin Zhao, Zhihao Xie, Zhipeng Zhang.
      </i><br>
      An action-conditioned world model trained with reinforcement learning to keep embodied simulation stable.
      <br>
      <b><i class="venue">ICLR 2027 (In Submission) &nbsp;</i></b>
    </div>
  </div>
</div>

{% include embodiedsmith-card.html %}

<div class="publication-card">
  <div class="work-row">
    <div class="pub-media-rotator">
      <img src="images/coco/teaser_mk1.png" alt="CoCo teaser figure">
    </div>
    <div>
      <strong>CoCo: Code as CoT for Text-to-Image Preview and Rare Concept Generation</strong><br>
      <i class="authors">
        Haodong Li, Chunmei Qing<sup>*</sup>, Huanyu Zhang, Dongzhi Jiang, Yihang Zou, Hongbo Peng, Dingming Li, Yuhong Dai,
        <a href="https://oplisty.github.io/" target="_blank"><strong>Zepeng Lin</strong></a>,
        Juanxi Tian, Yi Zhou, Siqi Dai, Jingwei Wu, Pheng-Ann Heng<sup>*</sup>.
      </i><br>
      <i class="author-roles"><sup>*</sup>Corresponding author.</i><br>
      We propose a code-driven reasoning framework that renders executable scene layouts as deterministic visual drafts before refining them into high-fidelity text-to-image results. We also introduce CoCo-10K for learning structured draft-to-final image refinement.
      <br>
      <b><i class="venue">ECCV 2026 (Accepted)</i></b>
      <br>
      <a class="pub-badge pub-badge-arxiv" href="https://arxiv.org/abs/2603.08652" target="_blank">arXiv:2603.08652</a>
    </div>
  </div>
</div>
</div>
</div>


<h2 id="research-experience"><span id="experience"></span>Research Experience</h2>

<div class="experience-container two-card-scroll" tabindex="0" role="region" aria-labelledby="research-experience">

  <div class="experience-card">
      <img src="images/iiis-emblem.png" alt="IIIS institute emblem" class="experience-logo">
      <div class="experience-info">
          <strong><a href="https://iiis.tsinghua.edu.cn/" target="_blank">Tsinghua University Institute for Interdisciplinary Information Sciences (IIIS)</a></strong><br>
          <em>2026.11 – Present</em><br>
          Research project supervised by <a href="https://www.mengdixu.me/" target="_blank"><em>Mengdi Xu</em></a>, in cooperation with <a href="https://jedward225.github.io/" target="_blank"><em>Jiajun Liu</em></a><br>
          <span class="experience-description">Research on Embodied AI and robotic learning.</span>
      </div>
  </div>

  <div class="experience-card">
      <img src="images/HKUST.png" alt="HKUST logo" class="experience-logo">
      <div class="experience-info">
          <strong>HKUST</strong><br>
          <em>2026.07 – Present</em><br>
          Robot Learning Intern working with <a href="https://songwxuan.github.io/"><em>Wenxuan Song</em></a><br>
          <span class="experience-description">Main contribution: Responsible for generating large-scale robot memory datasets and contributing to the pretraining of robotic memory capabilities. Also led the design of a benchmark to evaluate the error-recovery capabilities of Vision-Language-Action (VLA) models in mobile manipulation tasks.</span>
      </div>
  </div>

  <div class="experience-card">
      <img src="images/pku.png" alt="Peking University logo" class="experience-logo">
      <div class="experience-info">
          <strong>Peking University</strong><br>
          <em>2026.03 – 2026.07</em><br>
          Robot Learning Intern working with <a href="https://yuechen0614.github.io/"><em>Yue Chen</em></a><br>
          <span class="experience-description">Main contribution: teaching hotpot robots to understand human emotions.</span>
      </div>
  </div>

  <div class="experience-card">
      <img src="images/scut.jpg" alt="South China University of Technology logo" class="experience-logo">
      <div class="experience-info">
          <strong>South China University of Technology</strong><br>
          <em>2025.04 – 2026.03</em><br>
          Robot Learning Intern advised by <a href="https://zhuanghp.github.io/"><em>Huiping Zhuang</em></a><br>
          <span class="experience-description">Research on Embodied AI and robotic learning.</span>
      </div>
  </div>

</div>


Industry Experience
--------------

<div class="experience-container">

  <div class="experience-card">
      <img src="images/lightwheel.png" alt="Lightwheel ai logo" class="experience-logo">
      <div class="experience-info">
          <strong>Lightwheel AI</strong><br>
          <em>2026.03 – 2026.07</em><br>
          Robot Learning Intern working with <a href="https://yuechen0614.github.io/"><em>Yue Chen</em></a><br>
          <span class="experience-description">Main contribution: Responsible for building the simulation infra and training mobile operation end-to-end VLA.</span>
      </div>
  </div>

</div>

Projects
--------
<p class="card-scroll-hint" id="projects-scroll-hint">4 projects · Scroll to explore ↓</p>
<div id="projects-list" class="two-card-scroll" tabindex="0" role="region" aria-labelledby="projects" aria-describedby="projects-scroll-hint">
<div class="project-card" data-category="project">
  <div class="work-row">
    <div class="pub-media-rotator" data-interval="4000">
      <img src="images/roboprep.png" alt="RoboPrep UI screenshot">
    </div>
    <div>
      <strong>RoboPrep</strong><br>
      <i class="authors">
        <a href="https://oplisty.github.io/" target="_blank"><strong>Zepeng Lin</strong></a>.
      </i><br>
      An embodied AI interview preparation platform: curated interview questions and knowledge base, an ML coding judge, and company intelligence for robotics roles.
      <br>
      <a class="pub-badge pub-badge-github" href="https://github.com/oplisty/RoboPrep"><i class="fab fa-github"></i>GitHub</a>
    </div>
  </div>
</div>

<div class="project-card" data-category="project">
  <div class="work-row">
    <div class="pub-media-rotator" data-interval="4000">
      <img src="images/autodatagen.png" alt="AutoDataGen">
      <video src="downloads/autodatagen.mp4?v=3" muted playsinline></video>
    </div>
    <div>
      <strong>AutoDataGen</strong><br>
      Responsible for adapting curobo to different robots and generating simulation data for mobile manipulation robots, including curobo and IK adaptation for various mobile-base robots (e.g., G1, X7s) and development of corresponding adapters. Built IsaacLab gym environments and wrote environment registration code for different robots, covering three actuation modes (e.g., absolute and relative joint-angle control). Also fixed the IsaacLab platform bug where PhysX and USD misalignment caused curobo collision-avoidance failures.
      <br>
      <a class="pub-badge pub-badge-github" href="https://github.com/LightwheelAI/AutoDataGen"><i class="fab fa-github"></i>GitHub</a>
    </div>
  </div>
</div>

<div class="project-card" data-category="project">
  <div class="work-row">
    <div class="pub-media-rotator" data-interval="4000">
      <video src="downloads/graphrl-fleet.mp4" autoplay muted loop playsinline></video>
    </div>
    <div>
      <strong>GraphRL-Fleet</strong><br>
      <i class="authors">
        <a href="https://oplisty.github.io/" target="_blank"><strong>Zepeng Lin</strong></a>, Guanyu Xin, Yuxuan Xue.
      </i><br>
     A research-oriented repository for dynamic scheduling of new energy logistics fleets, featuring a graph-based simulation engine, Guangzhou Panyu district real road-network data, online heuristic and Q-learning policies, an offline MILP baseline, a FastAPI backend, and a web visualization frontend.
      <br>
      <a class="pub-badge pub-badge-github" href="https://github.com/oplisty/GraphRL-Fleet"><i class="fab fa-github"></i>GitHub</a>
    </div>
  </div>
</div>

<div class="project-card" data-category="project">
  <div class="work-row">
    <div class="pub-media-rotator" data-interval="4000">
      <img src="images/2.png" alt="WowPage">
    </div>
    <div>
      <strong>HW4openclass</strong><br>
      <i class="authors">
        <a href="https://oplisty.github.io/" target="_blank"><strong>Zepeng Lin</strong></a>.
      </i><br>
      Summary of answers to publicly available foreign courses that have been studied.
      <br>
      <a class="pub-badge pub-badge-github" href="https://github.com/oplisty/HW4openclass"><i class="fab fa-github"></i>GitHub</a>
    </div>
  </div>
</div>



</div>

Awards
--------
- *2026.12*, <strong>3rd Place Worldwide (Finals)</strong>, <strong><a href="https://robosyn-bench.net/" target="_blank" rel="noopener noreferrer">RoboSynChallenge @ NeurIPS 2026</a></strong>.
- *2025.11*, First prize in <strong><a href="https://www.cms.org.cn/Home/comp/comp_details/id/1434.html">The Chinese Mathematics Competitions for College Students</a></strong> (Top 6%).
- *2025.05*, Meritorious Winner in <strong><a href="https://www.comap.com/contests/mcm-icm">Mathematical Contest in Modeling</a></strong> (Top 6%).

<script src="/assets/js/pub_media_rotator.js"></script>
<script src="{{ '/assets/js/publication-tabs.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/card-scroll.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/project-demo.js' | relative_url }}" defer></script>
