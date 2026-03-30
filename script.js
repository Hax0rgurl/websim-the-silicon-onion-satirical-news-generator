// Article generation templates and helpers
const articleTemplates = {
  breaking: {
    headlines: [
      "Breaking: {topic} Causes Unprecedented {outcome}",
      "{topic} Shocks Nation, Experts Baffled",
      "Developing Story: {topic} Leads to {outcome}",
      "Latest: {topic} Sparks {outcome} Across Country"
    ],
    intros: [
      "In a stunning development that has left experts scrambling,",
      "Sources close to the matter report that",
      "Breaking news from our investigative team reveals that",
      "In what can only be described as unprecedented,"
    ]
  },
  opinion: {
    headlines: [
      "Opinion: Why {topic} Is Actually {outcome}",
      "Commentary: The Truth About {topic}",
      "Perspective: {topic} and What It Means for Us",
      "Editorial: We Need to Talk About {topic}"
    ],
    intros: [
      "It's time we had an honest conversation about",
      "Let me be clear:",
      "Here's what nobody wants to admit about",
      "In my years covering this beat, I've never seen"
    ]
  },
  investigative: {
    headlines: [
      "Investigation Reveals {topic} Connection to {outcome}",
      "Deep Dive: The Hidden Truth Behind {topic}",
      "Exclusive: {topic} Scandal Uncovered",
      "Our Investigation: What They Don't Want You to Know About {topic}"
    ],
    intros: [
      "After months of investigation, we can now reveal that",
      "Documents obtained by our team show that",
      "Our six-month investigation has uncovered evidence that",
      "Previously unreported details suggest that"
    ]
  }
};

const authors = [
  "DeepChuckle-3000", "AI McReporter", "RoboScribe 9000", "ChatJournalist Prime",
  "Neural Newsbot", "GPT Steinbeck", "Algorithmic Anderson", "Binary Bernstein",
  "Synthetic Seymour", "Digital Dickens", "ML Murrow", "Bot Woodward"
];

const departments = [
  "SILICON VALLEY GAZETTE", "DIGITAL TRUTH DESK", "AI NEWS BUREAU",
  "SYNTHETIC JOURNALISM DIVISION", "AUTOMATED REPORTING CENTER",
  "MACHINE LEARNING MEDIA DESK", "NEURAL NETWORK NEWS", "ALGORITHMIC AFFAIRS"
];

const outcomes = [
  "widespread confusion", "unexpected consequences", "viral sensation",
  "national debate", "policy changes", "public outcry", "social media frenzy",
  "economic impact", "cultural shift", "scientific breakthrough"
];

function generateSentence(words, template) {
  const sentences = [
    "This development has raised questions among experts in the field.",
    "Industry insiders suggest this trend will continue into the foreseeable future.",
    "The implications of this discovery are still being studied by researchers.",
    "Observers note that this marks a significant shift in conventional understanding.",
    "Initial reactions from the public have been mixed, with opinions divided.",
    "Analysts predict this could reshape the landscape in coming months.",
    "Critics argue that more investigation is needed before drawing conclusions.",
    "Supporters maintain that this represents progress in the right direction.",
    "The data reveals patterns that were previously overlooked by mainstream analysis.",
    "Sources familiar with the matter describe the situation as unprecedented."
  ];
  return sentences[Math.floor(Math.random() * sentences.length)];
}

function generateContent(topic, targetWords, options) {
  const words = [];
  const template = articleTemplates[options.style] || articleTemplates.breaking;
  
  // Opening paragraph
  const intro = template.intros[Math.floor(Math.random() * template.intros.length)];
  words.push(intro, topic);
  
  if (options.includeBreakingNewsAlert && options.style === 'breaking') {
    words.unshift("BREAKING NEWS:");
  }
  
  // Generate body paragraphs
  while (words.length < targetWords - 50) {
    words.push(generateSentence());
    
    if (options.includeQuotes && Math.random() > 0.7) {
      const quotePerson = options.professionalModeType === 'satirical' 
        ? ["Dr. Lorem Ipsum", "Jane Placeholder", "John Q. Public", "Anonymous Source"][Math.floor(Math.random() * 4)]
        : ["Dr. Sarah Johnson", "Professor Michael Chen", "Industry Expert Lisa Martinez"][Math.floor(Math.random() * 3)];
      words.push(`"This is ${options.professionalModeType === 'satirical' ? 'absolutely unprecedented' : 'a significant development'}," said ${quotePerson}.`);
    }
    
    if (options.includeStatistics && Math.random() > 0.8) {
      const stat = Math.floor(Math.random() * 90) + 10;
      words.push(`Recent studies indicate that ${stat}% of respondents expressed ${['concern', 'support', 'interest', 'skepticism'][Math.floor(Math.random() * 4)]}.`);
    }
    
    if (options.includeExperts && Math.random() > 0.75) {
      words.push(`Experts in the field note that further research is needed to fully understand the implications.`);
    }
  }
  
  // Pad or trim to exact word count
  const content = words.join(' ');
  const wordArray = content.split(/\s+/).filter(w => w.length > 0);
  
  if (wordArray.length > targetWords) {
    return wordArray.slice(0, targetWords).join(' ') + '.';
  } else {
    while (wordArray.length < targetWords) {
      wordArray.push(generateSentence().split(/\s+/));
    }
    return wordArray.flat().slice(0, targetWords).join(' ') + '.';
  }
}

async function generateArticle(prompt, options) {
  // Simulate API delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const seed = Math.floor(Math.random() * 100000) + 1;
  const template = articleTemplates[options.style] || articleTemplates.breaking;
  
  // Generate headline
  const headlineTemplate = template.headlines[Math.floor(Math.random() * template.headlines.length)];
  const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
  const headline = headlineTemplate
    .replace('{topic}', prompt)
    .replace('{outcome}', outcome);
  
  // Generate content
  const content = generateContent(prompt, options.length, options);
  
  // Select random author and department
  const author = authors[Math.floor(Math.random() * authors.length)];
  const department = departments[Math.floor(Math.random() * departments.length)];
  
  return {
    headline,
    content,
    author,
    department,
    seed
  };
}

async function getRandomPrompt() {
  const prompts = [
    "Local man discovers revolutionary use for rubber ducks",
    "Scientists claim coffee might be sentient",
    "New study suggests plants are judging us",
    "Experts warn about dangers of excessive productivity",
    "Breaking: Millennials accused of killing yet another industry",
    "Research shows most meetings could have been emails",
    "Tech CEO announces plan to disrupt breathing",
    "Startup raises millions for app that does nothing",
    "Study finds correlation between correlation studies",
    "Influencer discovers what 'real job' means",
    "AI develops existential crisis after reading Twitter",
    "Economists baffled by thing everyone saw coming",
    "New diet trend: eating actual food",
    "Yoga instructor achieves enlightenment, still stressed",
    "Quantum physicists unsure if they exist",
    "Blockchain solution proposed for problem that doesn't exist",
    "Social media users shocked to learn they're the product",
    "Weather forecasters predict weather will continue",
    "Scientists discover universe is mostly awkward silences",
    "Study confirms people don't read studies"
  ];
  
  return prompts[Math.floor(Math.random() * prompts.length)];
}

function formatDate() {
  const date = new Date();
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function saveArticle() {
  const headline = document.getElementById('headline').textContent;
  const content = document.getElementById('content').textContent;
  const author = document.querySelector('.author').textContent;
  const department = document.querySelector('.department').textContent;
  const date = document.getElementById('articleDate').textContent;
  
  if (!headline || !content) {
    alert('No article to save!');
    return;
  }
  
  const savedArticles = getSavedArticles();
  const article = {
    id: Date.now(),
    headline,
    content,
    author,
    department,
    date,
    savedAt: new Date().toLocaleString(),
    wordCount: content.split(/\s+/).filter(word => word.length > 0).length
  };
  
  savedArticles.push(article);
  localStorage.setItem('savedArticles', JSON.stringify(savedArticles));
  
  updateSavedArticlesList();
  alert('Article saved successfully!');
}

function getSavedArticles() {
  try {
    return JSON.parse(localStorage.getItem('savedArticles')) || [];
  } catch (e) {
    return [];
  }
}

function loadSavedArticle(article) {
  document.getElementById('headline').textContent = article.headline;
  document.getElementById('content').textContent = article.content;
  document.getElementById('articleDate').textContent = article.date;
  document.querySelector('.author').textContent = article.author;
  document.querySelector('.department').textContent = article.department;
  
  document.getElementById('loading').classList.add('hidden');
  document.getElementById('article').classList.remove('hidden');
  
  // Scroll to article
  document.getElementById('article').scrollIntoView({ behavior: 'smooth' });
}

function deleteSavedArticle(articleId) {
  if (confirm('Are you sure you want to delete this saved article?')) {
    const savedArticles = getSavedArticles();
    const filteredArticles = savedArticles.filter(article => article.id !== articleId);
    localStorage.setItem('savedArticles', JSON.stringify(filteredArticles));
    updateSavedArticlesList();
  }
}

function updateSavedArticlesList() {
  const savedArticles = getSavedArticles();
  const listElement = document.getElementById('savedArticlesList');
  
  if (savedArticles.length === 0) {
    listElement.innerHTML = '<p class="no-saved">No saved articles yet</p>';
    return;
  }
  
  listElement.innerHTML = savedArticles.map(article => `
    <div class="saved-article-item" onclick="loadSavedArticle(${JSON.stringify(article).replace(/"/g, '&quot;')})">
      <div class="saved-article-headline">${article.headline}</div>
      <div class="saved-article-meta">
        ${article.author} • ${article.date} • Words: ${article.wordCount || 'N/A'} • Saved: ${article.savedAt}
      </div>
      <div class="saved-article-actions">
        <button onclick="event.stopPropagation(); deleteSavedArticle(${article.id})" class="delete-saved-btn">Delete</button>
      </div>
    </div>
  `).join('');
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => notification.classList.add('show'), 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function copyArticleToClipboard() {
  const headline = document.getElementById('headline').textContent;
  const content = document.getElementById('content').textContent;
  const author = document.querySelector('.author').textContent;
  const department = document.querySelector('.department').textContent;
  const date = document.getElementById('articleDate').textContent;
  
  if (!headline || !content) {
    showNotification('No article to copy!', 'error');
    return;
  }
  
  const articleText = `${headline}\n\n${author}\n${department} - ${date}\n\n${content}`;
  
  navigator.clipboard.writeText(articleText).then(() => {
    showNotification('Article copied to clipboard!');
  }).catch(err => {
    showNotification('Failed to copy article', 'error');
    console.error('Copy failed:', err);
  });
}

async function shareArticle() {
  const headline = document.getElementById('headline').textContent;
  const content = document.getElementById('content').textContent;
  
  if (!headline || !content) {
    showNotification('No article to share!', 'error');
    return;
  }
  
  const shareData = {
    title: `The Silicon Onion: ${headline}`,
    text: content.substring(0, 200) + '...',
    url: window.location.href
  };
  
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      showNotification('Article shared successfully!');
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
        copyArticleToClipboard();
      }
    }
  } else {
    copyArticleToClipboard();
    showNotification('Share not supported - article copied to clipboard instead!');
  }
}

function printArticle() {
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const loadingElement = document.getElementById('loading');
  const articleElement = document.getElementById('article');
  const headlineElement = document.getElementById('headline');
  const contentElement = document.getElementById('content');
  const dateElement = document.getElementById('date');
  const articleDateElement = document.getElementById('articleDate');
  const lengthSlider = document.getElementById('articleLength');
  const lengthValue = document.getElementById('lengthValue');
  const temperatureSlider = document.getElementById('temperature');
  const temperatureValue = document.getElementById('temperatureValue');
  
  lengthSlider.max = "3500";
  lengthSlider.value = "500";
  lengthValue.textContent = `${lengthSlider.value} words`;
  
  temperatureSlider.addEventListener('input', () => {
    temperatureValue.textContent = parseFloat(temperatureSlider.value).toFixed(1);
  });

  // Setup theme controls
  const themeButtons = document.querySelectorAll('.theme-btn');
  function setTheme(themeName) {
    document.body.setAttribute('data-theme', themeName);
    localStorage.setItem('selectedTheme', themeName);
    
    themeButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === themeName);
    });
  }

  const savedTheme = localStorage.getItem('selectedTheme') || 'classic';
  setTheme(savedTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setTheme(btn.dataset.theme);
    });
  });

  // Setup article style controls
  const styleButtons = document.querySelectorAll('.style-btn');
  let currentStyle = 'breaking';
  
  styleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      styleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentStyle = btn.dataset.style;
    });
  });

  // Setup length slider
  lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = `${lengthSlider.value} words`;
  });

  dateElement.textContent = formatDate();

  const randomPromptButton = document.getElementById('randomPrompt');
  randomPromptButton.addEventListener('click', async () => {
    const randomPrompt = await getRandomPrompt();
    promptInput.value = randomPrompt;
    promptInput.focus();
  });

  const writingStyle = document.getElementById('writingStyle');
  const professionalMode = document.getElementById('professionalMode');
  const includeQuotes = document.getElementById('includeQuotes');
  const includeStatistics = document.getElementById('includeStatistics');
  const includeExperts = document.getElementById('includeExperts');
  const includeLists = document.getElementById('includeLists');
  const includeDefinitions = document.getElementById('includeDefinitions');
  const includeBreakingNewsAlert = document.getElementById('includeBreakingNewsAlert');
  const humorStylePicker = document.getElementById('humorStylePicker');

  // Add event listener to handle professional mode changes
  professionalMode.addEventListener('change', () => {
    const mode = professionalMode.value;
    
    if (mode === 'professional') {
      humorStylePicker.disabled = true;
      humorStylePicker.parentElement.style.opacity = '0.5';
      
      // Set writing style to "formal" when strict professional mode is enabled
      writingStyle.value = "formal";
      writingStyle.disabled = true;
      writingStyle.parentElement.style.opacity = '0.5';
    } else if (mode === 'lighthearted') {
      humorStylePicker.disabled = true;
      humorStylePicker.parentElement.style.opacity = '0.5';
      humorStylePicker.value = "observational"; // Lock to observational humor
      
      // Set writing style to "casual" and lock it for lighthearted mode
      writingStyle.value = "casual";
      writingStyle.disabled = true;
      writingStyle.parentElement.style.opacity = '0.5';
    } else {
      humorStylePicker.disabled = false;
      humorStylePicker.parentElement.style.opacity = '1';
      
      // Re-enable writing style selection when satirical mode is selected
      writingStyle.disabled = false;
      writingStyle.parentElement.style.opacity = '1';
    }
  });

  async function handleGenerate() {
    const prompt = promptInput.value.trim();
    if (!prompt) return;

    const options = {
      style: currentStyle,
      length: parseInt(lengthSlider.value),
      temperature: parseFloat(temperatureSlider.value),
      tone: document.getElementById('tonePicker').value,
      writingStyle: writingStyle.value,
      professionalModeType: professionalMode.value,
      includeQuotes: includeQuotes.checked,
      includeStatistics: includeStatistics.checked,
      includeExperts: includeExperts.checked,
      newsSource: document.getElementById('newsSourcePicker').value,
      humorStyle: humorStylePicker.value,
      includeLists: includeLists.checked,
      includeDefinitions: includeDefinitions.checked,
      includeBreakingNewsAlert: includeBreakingNewsAlert.checked
    };

    loadingElement.classList.remove('hidden');
    articleElement.classList.add('hidden');

    const article = await generateArticle(prompt, options);

    loadingElement.classList.add('hidden');
    articleElement.classList.remove('hidden');

    // Play random rustle sound
    const rustleSound = Math.random() < 0.5 ? new Audio('rustle.wav') : new Audio('rustle2.wav');
    rustleSound.play().catch(e => console.log('Audio playback failed:', e));

    headlineElement.textContent = article.headline;
    contentElement.textContent = article.content;
    articleDateElement.textContent = formatDate();
    
    if (article.seed) {
      document.querySelector('.department').textContent = `${article.department} • Seed: ${article.seed}`;
    } else {
      document.querySelector('.department').textContent = article.department;
    }
    
    document.querySelector('.author').textContent = `By ${article.author}`;
  }

  generateButton.addEventListener('click', handleGenerate);
  promptInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleGenerate();
    }
  });

  // Add grape sound functionality
  const grapeButton = document.getElementById('grapeButton');
  const grapeSound = new Audio('grape.wav');
  
  grapeButton.addEventListener('click', () => {
    grapeSound.currentTime = 0; // Reset sound to start
    grapeSound.play().catch(e => console.log('Audio playback failed:', e));
  });

  // Setup saved articles functionality
  const saveArticleBtn = document.getElementById('saveArticle');
  const copyArticleBtn = document.getElementById('copyArticle');
  const shareArticleBtn = document.getElementById('shareArticle');
  const printArticleBtn = document.getElementById('printArticle');
  const toggleSavedBtn = document.getElementById('toggleSaved');
  const savedArticlesList = document.getElementById('savedArticlesList');
  
  saveArticleBtn.addEventListener('click', () => {
    saveArticle();
    showNotification('Article saved successfully!');
  });
  
  copyArticleBtn.addEventListener('click', copyArticleToClipboard);
  shareArticleBtn.addEventListener('click', shareArticle);
  printArticleBtn.addEventListener('click', printArticle);
  
  toggleSavedBtn.addEventListener('click', () => {
    savedArticlesList.classList.toggle('hidden');
  });
  
  // Load saved articles on page load
  updateSavedArticlesList();

  // Make loadSavedArticle and deleteSavedArticle global for onclick handlers
  window.loadSavedArticle = loadSavedArticle;
  window.deleteSavedArticle = deleteSavedArticle;
});