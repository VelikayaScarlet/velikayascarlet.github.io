---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am a Ph.D. student at the <a href="https://nlp.ist.i.kyoto-u.ac.jp/EN/">Language Media Lab</a> of Kyoto University, under the supervision of <a href="https://murawaki.org">Yugo Murawaki</a>.

Prior to this, I obtained my Master's degree in Software Engineering from Inner Mongolia University (2026) and my Bachelor's degree in Computer Science from Zhengzhou University of Light Industry (2023).



<!-- I am currently a Doctoral Student at the <a href="https://nlp.ist.i.kyoto-u.ac.jp/EN/">Language Media Lab (Former Kurohashi's Lab)</a>, Kyoto University, working under the supervision of <a href="murawaki.org">Murawaki Yugo</a>. Prior to this, I earned my master's degree at Inner Mongolia University and bachelor's degree at Zhengzhou University of Light Industry. -->

<div markdown="1" class="research-box">

My research interests include:

**1️⃣ Human-centered NLP** — Bias & Fairness (<a href="https://aclanthology.org/2025.findings-acl.313/">McBE</a>, <a href="https://aclanthology.org/2025.emnlp-main.105/">F²Bench</a>, <a href="https://arxiv.org/abs/2610.01696">Acmite</a>), (Sub)Cultures (<a href="https://aclanthology.org/2026.findings-acl.128/">Mouse</a>), and Social Awareness (<a href="https://arxiv.org/abs/2610.20785">APRiL</a>)

**2️⃣ Multilingual & Chinese NLP** — Multilingual & Low-resource Systems, Chinese NLP (<a href="https://aclanthology.org/2026.acl-long.238/">CEDAR</a>), and Poems × LLMs (<a href="https://aclanthology.org/2026.acl-long.245/">ChangAn</a>, <a href="https://arxiv.org/abs/2608.21827">Peony</a>)

</div>




<!-- My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->


# 🔥 News

<ul class="news-list" tabindex="0" aria-label="News updates">
  <li><span class="news-date">2026.12</span> <span class="news-content">🎉🎉 One paper about efficient long-context inference has been accepted by ICLR 2027!</span></li>
  <li><span class="news-date">2026.09</span> <span class="news-content">🎉🎉 One paper about LLM pruning has been accepted by NeurIPS 2026!</span></li>
  <li><span class="news-date">2026.09</span> <span class="news-content">🎉🎉 One paper about narrative generation has been accepted by AACL-IJCNLP 2026!</span></li>
  <li><span class="news-date">2026.08</span> <span class="news-content">🎉🎉 One paper about agent-based debiasing has been accepted by EMNLP 2026!</span></li>
  <li><span class="news-date">2026.07</span> <span class="news-content">🎉🎉 One paper about Songci machine translation has been accepted by Data Intelligence (SCI CAS Q2)!</span></li>
  <li><span class="news-date">2026.04</span> <span class="news-content">🎉🎉 8 papers (3 Main and 5 Findings) have been accepted by ACL 2026!</span></li>
  <li><span class="news-date">2026.03</span> <span class="news-content">🎉🎉 Two papers about handwritten mathematical expression recognition &amp; multimodal KG Completion have been accepted by ICME 2026!</span></li>
  <li><span class="news-date">2025.08</span> <span class="news-content">🎉🎉 One paper about acupoint localization has been accepted by Frontiers in Physiology (JCR Q1)!</span></li>
  <li><span class="news-date">2025.08</span> <span class="news-content">🎉🎉 One paper about open-ended fairness evaluation has been accepted by EMNLP 2025!</span></li>
  <li><span class="news-date">2025.07</span> <span class="news-content">🎉🎉 One paper about multimodal sarcasm detection has been accepted by Data Intelligence (SCI CAS Q2)!</span></li>
  <li><span class="news-date">2025.05</span> <span class="news-content">🎉🎉 Two papers about Chinese bias evaluation &amp; KG embeddings have been accepted by ACL 2025!</span></li>
</ul>

# 📝 Selected Publications 

For Full Publications, see my <a href='https://scholar.google.com/citations?user=IUd0Hj8AAAAJ'>Google Scholar</a> <a href='https://scholar.google.com/citations?user=IUd0Hj8AAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>.

<ul class="publication-showcase">
  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/mcbe.png' | relative_url }}"><img src="{{ '/images/publications/mcbe.png' | relative_url }}" alt="Figure from the mcbe paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--acl">ACL 2025</span>
      <h3 class="publication-title"><a href="https://aclanthology.org/2025.findings-acl.313/">McBE: A Multi-task Chinese Bias Evaluation Benchmark for Large Language Models</a></h3>
      <p class="publication-authors"><strong>Tian Lan</strong>, Xiangdong Su, Xu Liu, Ruirui Wang, Ke Chang, Jiang Li, Guanglai Gao</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/f2bench.png' | relative_url }}"><img src="{{ '/images/publications/f2bench.png' | relative_url }}" alt="Figure from the f2bench paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--emnlp">EMNLP 2025</span>
      <h3 class="publication-title"><a href="https://aclanthology.org/2025.emnlp-main.105/">F²Bench: An Open-ended Fairness Evaluation Benchmark for LLMs with Factuality Considerations</a></h3>
      <p class="publication-authors"><strong>Tian Lan</strong>, Jiang Li, Yemin Wang, Xu Liu, Xiangdong Su, Guanglai Gao</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/cedar.png' | relative_url }}"><img src="{{ '/images/publications/cedar.png' | relative_url }}" alt="Figure from the cedar paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--acl">ACL 2026</span>
      <h3 class="publication-title"><a href="https://aclanthology.org/2026.acl-long.238/">CEDAR: A Chinese Evaluation Dataset for Computational Argumentation</a></h3>
      <p class="publication-authors"><strong>Tian Lan*</strong>, Jiang Li*, Rong Yan, Feilong Bao, Weihua Wang, Guanglai Gao, Xiangdong Su</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/changan.png' | relative_url }}"><img src="{{ '/images/publications/changan.png' | relative_url }}" alt="Figure from the changan paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <div class="publication-badges">
        <span class="publication-venue publication-venue--acl">ACL 2026</span>
        <span class="publication-badge--oral">Oral</span>
      </div>
      <h3 class="publication-title"><a href="https://aclanthology.org/2026.acl-long.245/">Who Wrote This Line? Evaluating the Detection of LLM-Generated Classical Chinese Poetry</a></h3>
      <p class="publication-authors">Jiang Li*, <strong>Tian Lan*</strong>, Shanshan Wang, Dongxing Zhang, Dianqing Lin, Guanglai Gao, Derek F. Wong, Xiangdong Su</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/chouxiang.png' | relative_url }}"><img src="{{ '/images/publications/chouxiang.png' | relative_url }}" alt="Figure from the chouxiang paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--acl">ACL 2026</span>
      <h3 class="publication-title"><a href="https://aclanthology.org/2026.findings-acl.128/">Exploring the Capability Boundaries of LLMs in Mastering of Chinese Chouxiang Language</a></h3>
      <p class="publication-authors">Dianqing Lin*, <strong>Tian Lan*</strong>, Jiali Zhu*, Jiang Li, Wei Chen, Xu Liu, Aruukhan, Xiangdong Su, Hongxu Hou, Guanglai Gao</p>
    </div>
  </li>
</ul>

### Preprints

<ul class="publication-showcase">
  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/genread.png' | relative_url }}"><img src="{{ '/images/publications/genread.png' | relative_url }}" alt="Figure from the GenRead-CN paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--other">arXiv 2026</span>
      <h3 class="publication-title"><a href="https://arxiv.org/abs/2612.32301">Can MLLMs Read What Humans Can? Benchmarking Human-Aligned Chinese Text Recovery in AI-Generated Visual Content</a></h3>
      <p class="publication-authors"><strong>Tian Lan</strong>, Qingyuan Qiu, Chenxi Zhou, Jiang Li</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/april.png' | relative_url }}"><img src="{{ '/images/publications/april.png' | relative_url }}" alt="Figure from the april paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--other">arXiv 2026</span>
      <h3 class="publication-title"><a href="https://arxiv.org/abs/2610.20785">APRiL: An Open-ended Benchmark for Chinese Social Awareness in Large Language Models</a></h3>
      <p class="publication-authors"><strong>Tian Lan</strong>, Han Zhang, Shanshan Wang, Yahan Yu, Jiang Li, Yugo Murawaki</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/acmite.png' | relative_url }}"><img src="{{ '/images/publications/acmite.png' | relative_url }}" alt="Figure from the acmite paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--other">arXiv 2026</span>
      <h3 class="publication-title"><a href="https://arxiv.org/abs/2610.01696">Acmite: Mitigating Gender Bias in LLMs through Concept-Guided Mutual Information</a></h3>
      <p class="publication-authors"><strong>Tian Lan</strong>, Xiaoqing Cheng, Han Zhang, Jiang Li</p>
    </div>
  </li>

  <li class="publication-row">
    <a class="publication-figure" href="{{ '/images/publications/peony.png' | relative_url }}"><img src="{{ '/images/publications/peony.png' | relative_url }}" alt="Figure from the peony paper" loading="lazy" width="204" height="122"></a>
    <div class="publication-citation">
      <span class="publication-venue publication-venue--other">arXiv 2026</span>
      <h3 class="publication-title"><a href="https://arxiv.org/abs/2608.21827">Do Large Language Models Perform Well on Comprehending Poetic Logic in Modern Chinese Poetry?</a></h3>
      <p class="publication-authors"><strong>Tian Lan*</strong>, Shanshan Wang*, Zehua Duo, Jiang Li, Guanglai Gao, Derek F. Wong, Xiangdong Su</p>
    </div>
  </li>
</ul>


# 🏆 Honors and Awards

<ul class="honor-list">
  <li><strong>2026</strong>: Outstanding Graduate</li>
  <li><strong>2025</strong>: <strong>National Scholarship</strong></li>
  <li><strong>2023</strong>: Outstanding Graduate</li>
</ul>

# 🎓 Education

<ul class="edu-list edu-timeline">
  <li>
    <span class="edu-year" aria-hidden="true">2026</span>
    <span class="edu-logo"><img src="/images/kyotou.png" alt="Kyoto University"></span>
    <span class="edu-info"><strong>Ph.D. Student</strong>, Kyoto University <span>(2026.10 – 2029.10 expected)</span><br><span class="edu-meta">Advisor: <a href="https://murawaki.org">Assoc. Prof. Yugo Murawaki</a></span></span>
  </li>
  <li>
    <span class="edu-year" aria-hidden="true">2023</span>
    <span class="edu-logo"><img src="/images/imu.png" alt="Inner Mongolia University"></span>
    <span class="edu-info"><strong>M.Eng. in Software Engineering</strong>, Inner Mongolia University <span>(2023.09 – 2026.06)</span><br><span class="edu-meta">Graduated with Outstanding Graduate. Advisors: <a href="https://scholar.google.com/citations?hl=en&amp;user=kY7jo_sAAAAJ">Prof. Xiangdong Su</a>, <a href="https://scholar.google.com/citations?user=Auw0-XoAAAAJ&amp;hl=en">Prof. Guanglai Gao</a></span></span>
  </li>
  <li>
    <span class="edu-year" aria-hidden="true">2019</span>
    <span class="edu-logo"><img src="/images/zzuli.png" alt="Zhengzhou University of Light Industry"></span>
    <span class="edu-info"><strong>B.E. in Computer Science</strong>, Zhengzhou University of Light Industry <span>(2019.09 – 2023.06)</span><br><span class="edu-meta">Graduated with Outstanding Graduate.</span></span>
  </li>
</ul>

<!-- # 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/)

# 💻 Internships
- *2019.05 - 2020.02*, [Lorem](https://github.com/), China. -->

# 📖 Academic Services

<ul class="service-list">
  <li><span class="service-badge service-badge--reviewer">Conference Reviewer</span> ACL ARR, ACM MM</li>
  <li><span class="service-badge service-badge--workshop">Workshop Reviewer</span> ACL StereACult, COLING 2027 TrustNLP</li>
</ul>

# 🚁 Beyond Academia

<div class="beyond-list">

<div class="beyond-item">
<span class="beyond-emoji">🎬</span>
<span class="beyond-text">I’m a Bilibili uploader (<a href="https://space.bilibili.com/23297003">Velikaya</a>), specializing in TNO-style superevent videos. I’m also passionate about language learning/constructing.</span>
</div>

<div class="beyond-item">
<span class="beyond-emoji">📜</span>
<span class="beyond-text">Whenever something moves me, I also enjoy writing classical Chinese poetry (See <a href="{{ '/creations/' | relative_url }}"><strong>Creations</strong></a> · <a href="https://sjtuguoxue.space/author/876" target="_blank" rel="noopener noreferrer"><strong>南洋吟游</strong></a>).</span>
</div>

</div>

<hr style="margin-top:2em; border:none; border-top:1px solid #e8dccf;">
