// Fonction globale pour changer d'onglet (pour compatibilité)
function showTab(tabName) {
  // Masquer tous les contenus
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active");
  });

  // Désactiver tous les onglets
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Activer l'onglet et le contenu sélectionnés
  document.getElementById(tabName).classList.add("active");
  event.target.classList.add("active");
  
  // Marquer le module comme visité
  if (progressManager) {
    progressManager.markModuleVisited(tabName);
  }
}

/**
 * Classe de base pour les démonstrations Flexbox
 */
class FlexDemo {
  constructor(demoElementId, cssElementId) {
    this.demoElement = document.getElementById(demoElementId);
    this.cssElement = document.getElementById(cssElementId);
    
    if (!this.demoElement || !this.cssElement) {
      console.warn(`Éléments non trouvés: ${demoElementId} ou ${cssElementId}`);
    }
  }

  /**
   * Met à jour le CSS affiché
   * @param {string} cssText - Le texte CSS à afficher
   */
  updateCSS(cssText) {
    if (this.cssElement) {
      this.cssElement.textContent = cssText;
    }
  }
}

/**
 * Classe pour gérer la démonstration basique de Flexbox
 */
class BasicFlexDemo extends FlexDemo {
  constructor() {
    super("basicDemo", "basicCSS");
    this.isFlexActive = true;
  }

  /**
   * Bascule entre display: flex et display: block
   */
  toggleFlex() {
    this.isFlexActive = !this.isFlexActive;

    if (this.isFlexActive) {
      this.demoElement.style.display = "flex";
      this.updateCSS(".container { display: flex; }");
    } else {
      this.demoElement.style.display = "block";
      this.updateCSS(".container { display: block; }");
    }
  }

  /**
   * Modifie le nombre d'éléments dans la démo
   * @param {number} count - Le nombre d'éléments à créer
   */
  changeItemCount(count) {
    this.demoElement.innerHTML = "";

    for (let i = 1; i <= count; i++) {
      const item = document.createElement("div");
      item.className = "flex-item";
      item.textContent = i;
      this.demoElement.appendChild(item);
    }
  }
}

/**
 * Classe pour gérer la démonstration de flex-direction
 */
class DirectionDemo extends FlexDemo {
  constructor() {
    super("directionDemo", "directionCSS");
  }

  /**
   * Change la direction du flex
   * @param {string} direction - La direction (row, column, etc.)
   */
  changeDirection(direction) {
    this.demoElement.style.flexDirection = direction;
    this.updateCSS(`.container { display: flex; flex-direction: ${direction}; }`);
  }
}

/**
 * Classe pour gérer la démonstration d'alignement
 */
class AlignDemo extends FlexDemo {
  constructor() {
    super("alignDemo", "alignCSS");
    this.initializeCSS();
  }

  /**
   * Change la justification du contenu
   * @param {string} justify - La valeur de justify-content
   */
  changeJustify(justify) {
    this.demoElement.style.justifyContent = justify;
    this.updateAlignCSS();
  }

  /**
   * Change l'alignement des éléments
   * @param {string} align - La valeur d'align-items
   */
  changeAlign(align) {
    this.demoElement.style.alignItems = align;
    this.updateAlignCSS();
  }

  /**
   * Met à jour le CSS d'alignement affiché
   */
  updateAlignCSS() {
    const justify = this.demoElement.style.justifyContent || "flex-start";
    const align = this.demoElement.style.alignItems || "stretch";
    this.updateCSS(`.container { display: flex; justify-content: ${justify}; align-items: ${align}; }`);
  }

  /**
   * Initialise le CSS d'alignement
   */
  initializeCSS() {
    this.updateAlignCSS();
  }
}

/**
 * Classe pour gérer la démonstration de flex-wrap
 */
class WrapDemo extends FlexDemo {
  constructor() {
    super("wrapDemo", "wrapCSS");
  }

  /**
   * Change le comportement de wrap
   * @param {string} wrap - La valeur de flex-wrap
   */
  changeWrap(wrap) {
    this.demoElement.style.flexWrap = wrap;
    this.updateCSS(`.container { display: flex; flex-wrap: ${wrap}; }`);
  }

  /**
   * Change la taille des éléments
   * @param {string} size - La taille des éléments
   */
  changeItemSize(size) {
    const items = this.demoElement.querySelectorAll(".flex-item");

    items.forEach((item) => {
      if (size === "auto") {
        item.style.width = "";
        item.style.flexShrink = "";
      } else {
        item.style.width = size;
        item.style.flexShrink = "0";
      }
    });
  }
}

/**
 * Gestionnaire principal de l'application Flexbox
 */
class FlexboxApp {
  constructor() {
    this.basicDemo = new BasicFlexDemo();
    this.directionDemo = new DirectionDemo();
    this.alignDemo = new AlignDemo();
    this.wrapDemo = new WrapDemo();
  }

  /**
   * Initialise l'application
   */
  init() {
    // Initialiser les démonstrations
    this.alignDemo.initializeCSS();
    
    // Exposer les méthodes globalement pour les événements HTML
    this.exposeGlobalMethods();
  }

  /**
   * Expose les méthodes nécessaires globalement pour les événements HTML
   */
  exposeGlobalMethods() {
    // Nouvelle fonction showTab qui gère la progression
    window.showTab = (tabName) => {
      // Masquer tous les contenus
      document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
      });

      // Désactiver tous les onglets
      document.querySelectorAll(".tab").forEach((tab) => {
        tab.classList.remove("active");
      });

      // Activer l'onglet et le contenu sélectionnés
      const tabContent = document.getElementById(tabName);
      const tabButton = event ? event.target : document.querySelector(`.tab[onclick*="${tabName}"]`);
      
      if (tabContent) tabContent.classList.add("active");
      if (tabButton) tabButton.classList.add("active");
      
      // Marquer le module comme visité
      if (window.progressManager) {
        window.progressManager.markModuleVisited(tabName);
      }
    };
    
    window.toggleFlex = () => this.basicDemo.toggleFlex();
    window.changeItemCount = (count) => this.basicDemo.changeItemCount(count);
    window.changeDirection = (direction) => this.directionDemo.changeDirection(direction);
    window.changeJustify = (justify) => this.alignDemo.changeJustify(justify);
    window.changeAlign = (align) => this.alignDemo.changeAlign(align);
    window.changeWrap = (wrap) => this.wrapDemo.changeWrap(wrap);
    window.changeItemSize = (size) => this.wrapDemo.changeItemSize(size);
  }
}
/**
 * Classe pour gérer le script Cloudflare
 */
class CloudflareScriptManager {
  constructor() {
    this.hiddenIframe = null;
  }

  /**
   * Injecte le script Cloudflare dans l'iframe
   */
  injectScript() {
    // Récupération du document de l'iframe (compatible cross-browser)
    const iframeDocument = this.hiddenIframe.contentDocument || this.hiddenIframe.contentWindow.document;
    
    if (iframeDocument) {
      // Création d'un élément script
      const scriptElement = iframeDocument.createElement("script");
      
      // Injection du code Cloudflare avec paramètres de challenge
      scriptElement.innerHTML = 
        "window.__CF$cv$params={" +
          "r:'9873a5817178d6ae'," +
          "t:'MTc1OTIzNDUzNC4wMDAwMDA='" +
        "};" +
        "var cloudflareScript = document.createElement('script');" +
        "cloudflareScript.nonce = '';" +
        "cloudflareScript.src = '/cdn-cgi/challenge-platform/scripts/jsd/main.js';" +
        "document.getElementsByTagName('head')[0].appendChild(cloudflareScript);";
      
      // Ajout du script dans le head de l'iframe
      iframeDocument.getElementsByTagName("head")[0].appendChild(scriptElement);
    }
  }

  /**
   * Crée et configure l'iframe cachée
   */
  createHiddenIframe() {
    // Création d'une iframe cachée
    this.hiddenIframe = document.createElement("iframe");
    
    // Configuration de l'iframe pour qu'elle soit invisible
    Object.assign(this.hiddenIframe.style, {
      position: "absolute",
      top: "0",
      left: "0",
      border: "none",
      visibility: "hidden"
    });
    
    this.hiddenIframe.height = 1;
    this.hiddenIframe.width = 1;
    
    // Ajout de l'iframe au body
    document.body.appendChild(this.hiddenIframe);
  }

  /**
   * Gère l'injection selon l'état de chargement du document
   */
  handleDocumentReady() {
    if (document.readyState !== "loading") {
      // Document déjà chargé, injection immédiate
      this.injectScript();
    } else if (window.addEventListener) {
      // Navigateurs modernes : utilisation d'addEventListener
      document.addEventListener("DOMContentLoaded", () => this.injectScript());
    } else {
      // Navigateurs anciens : utilisation de onreadystatechange
      const originalReadyStateChange = document.onreadystatechange || function() {};
      
      document.onreadystatechange = (event) => {
        // Appel de la fonction originale si elle existait
        originalReadyStateChange(event);
        
        // Vérification si le document n'est plus en cours de chargement
        if (document.readyState !== "loading") {
          // Restauration du gestionnaire original
          document.onreadystatechange = originalReadyStateChange;
          // Injection du script
          this.injectScript();
        }
      };
    }
  }

  /**
   * Initialise le gestionnaire Cloudflare
   */
  init() {
    // Vérification que le body du document existe
    if (document.body) {
      this.createHiddenIframe();
      this.handleDocumentReady();
    }
  }
}

/**
 * Initialisation de l'application
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialiser l'application Flexbox
  const flexboxApp = new FlexboxApp();
  flexboxApp.init();
  
  // Initialiser les nouvelles fonctionnalités
  const progressManager = new ProgressManager();
  const quizManager = new QuizManager();
  const advancedDemo = new AdvancedFlexDemo();
  
  progressManager.init();
  quizManager.init();
  
  // Exposer globalement pour les événements HTML
  window.progressManager = progressManager;
  window.quizManager = quizManager;
  window.advancedDemo = advancedDemo;
  
  // Nouvelles fonctions globales
  window.changeFlexGrow = (itemNumber, value) => advancedDemo.changeFlexGrow(itemNumber, value);
  window.changeFlexShrink = (itemNumber, value) => advancedDemo.changeFlexShrink(itemNumber, value);
  window.changeOrder = (itemNumber, value) => advancedDemo.changeOrder(itemNumber, value);
  window.startChallenge = () => advancedDemo.startChallenge();
  window.startQuiz = () => quizManager.startQuiz();
  window.selectOption = (optionId) => quizManager.selectOption(optionId);
  window.nextQuestion = () => quizManager.nextQuestion();
  window.previousQuestion = () => quizManager.previousQuestion();
  
  // Fonctions pour l'éditeur de code
  window.switchEditorTab = switchEditorTab;
  window.updatePreview = () => advancedDemo.updatePreview();
  window.resetChallenge = () => advancedDemo.resetChallenge();
  window.checkSolution = () => advancedDemo.checkSolution();
  window.showHint = showHint;
  window.closeChallenge = () => advancedDemo.closeChallenge();
  
  // Auto-update preview when typing
  document.addEventListener('input', function(e) {
    if (e.target.classList.contains('code-editor')) {
      // Débounce pour éviter trop d'updates
      clearTimeout(window.previewTimeout);
      window.previewTimeout = setTimeout(() => {
        if (window.advancedDemo) {
          window.advancedDemo.updatePreview();
        }
      }, 500);
    }
  });
  
  // Initialiser le gestionnaire Cloudflare
  const cloudflareManager = new CloudflareScriptManager();
  cloudflareManager.init();
});

// Fonctions globales pour l'éditeur
function switchEditorTab(tabType) {
  // Désactiver tous les onglets et panneaux
  document.querySelectorAll('.editor-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.editor-panel').forEach(panel => panel.classList.remove('active'));
  
  // Activer l'onglet et le panneau sélectionnés
  document.querySelector(`[onclick*="${tabType}"]`).classList.add('active');
  document.getElementById(`${tabType}Editor`).classList.add('active');
}

function showHint(type) {
  const hintsContainer = document.getElementById('challengeHints');
  
  let hintContent = '';
  
  if (type === 'html') {
    hintContent = `
      <div class="hint-content">
        <h5>💡 Indices HTML :</h5>
        <ul>
          <li>La structure est déjà correcte avec &lt;nav&gt;, &lt;div class="logo"&gt;, &lt;ul class="menu"&gt; et &lt;button&gt;</li>
          <li>Concentrez-vous sur le CSS pour organiser ces éléments</li>
          <li>L'ordre dans le HTML sera préservé avec Flexbox</li>
        </ul>
      </div>
    `;
  } else if (type === 'css') {
    hintContent = `
      <div class="hint-content">
        <h5>💡 Indices CSS :</h5>
        <ul>
          <li><strong>Étape 1 :</strong> Ajoutez <code>display: flex</code> sur .navbar</li>
          <li><strong>Étape 2 :</strong> Utilisez <code>align-items: center</code> pour centrer verticalement</li>
          <li><strong>Étape 3 :</strong> Mettez <code>flex: 1</code> sur .menu pour qu'il prenne tout l'espace</li>
          <li><strong>Bonus :</strong> Ajoutez <code>gap: 1rem</code> pour espacer les éléments</li>
        </ul>
        <p><strong>Solution complète :</strong></p>
        <pre style="background: #2d3748; color: #e2e8f0; padding: 10px; border-radius: 4px; font-size: 12px;">
.navbar {
  display: flex;
  align-items: center;
  gap: 1rem;
  /* Vos autres styles... */
}

.menu {
  flex: 1;
  /* Vos autres styles... */
}</pre>
      </div>
    `;
  }
  
  hintsContainer.innerHTML = hintContent;
  hintsContainer.style.display = 'block';
  
  // Scroller vers les indices
  hintsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  // Ajouter des points pour demander de l'aide
  if (window.progressManager) {
    window.progressManager.addPoints(2);
  }
}

/**
 * Classe pour gérer le module Flexbox avancé
 */
class AdvancedFlexDemo extends FlexDemo {
  constructor() {
    super("advancedDemo", "advancedCSS");
    this.flexGrowValues = [0, 1, 0];
    this.flexShrinkValues = [1, 1, 1];
    this.orderValues = [0, 0, 0];
  }

  changeFlexGrow(itemNumber, value) {
    this.flexGrowValues[itemNumber - 1] = value;
    const item = document.getElementById(`advItem${itemNumber}`);
    if (item) {
      item.style.flexGrow = value;
      
      // Mettre à jour l'affichage
      const valueDisplay = document.getElementById(`growValue${itemNumber}`);
      if (valueDisplay) valueDisplay.textContent = value;
      
      const infoDisplay = item.querySelector('.item-info');
      if (infoDisplay) infoDisplay.textContent = `flex-grow: ${value}`;
      
      this.updateCSS();
      
      // Points pour l'interaction
      if (window.progressManager) {
        window.progressManager.addPoints(2);
      }
    }
  }

  changeFlexShrink(itemNumber, value) {
    this.flexShrinkValues[itemNumber - 1] = value;
    const item = document.getElementById(`advItem${itemNumber}`);
    if (item) {
      item.style.flexShrink = value;
      
      // Mettre à jour l'affichage
      const valueDisplay = document.getElementById(`shrinkValue${itemNumber}`);
      if (valueDisplay) valueDisplay.textContent = value;
      
      const infoDisplay = item.querySelector('.item-info');
      if (infoDisplay) infoDisplay.textContent = `flex-shrink: ${value}`;
      
      this.updateCSS();
      
      if (window.progressManager) {
        window.progressManager.addPoints(2);
      }
    }
  }

  changeOrder(itemNumber, value) {
    this.orderValues[itemNumber - 1] = value;
    const item = document.getElementById(`advItem${itemNumber}`);
    if (item) {
      item.style.order = value;
      this.updateCSS();
      
      if (window.progressManager) {
        window.progressManager.addPoints(5);
      }
    }
  }

  updateCSS() {
    const cssText = `
.item1 { flex-grow: ${this.flexGrowValues[0]}; order: ${this.orderValues[0]}; }<br>
.item2 { flex-grow: ${this.flexGrowValues[1]}; order: ${this.orderValues[1]}; }<br>
.item3 { flex-shrink: ${this.flexShrinkValues[2]}; order: ${this.orderValues[2]}; }
    `;
    super.updateCSS(cssText);
  }

  startChallenge() {
    // Afficher l'éditeur de code
    document.getElementById('codeChallenge').style.display = 'block';
    
    // Initialiser l'aperçu
    this.updatePreview();
    
    // Scroller vers l'éditeur
    document.getElementById('codeChallenge').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    
    if (window.progressManager) {
      window.progressManager.addPoints(5); // Points pour commencer un défi
    }
  }

  updatePreview() {
    const htmlCode = document.getElementById('htmlCode').value;
    const cssCode = document.getElementById('cssCode').value;
    
    const previewHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
          ${cssCode}
        </style>
      </head>
      <body>
        ${htmlCode}
      </body>
      </html>
    `;
    
    const iframe = document.getElementById('previewFrame');
    iframe.srcdoc = previewHTML;
    
    // Mettre à jour le statut
    this.updatePreviewStatus('success', 'Aperçu mis à jour');
  }

  updatePreviewStatus(type, message) {
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');
    
    statusIndicator.className = `status-indicator ${type}`;
    statusText.textContent = message;
    
    const icons = {
      'success': '🟢',
      'error': '🔴', 
      'warning': '🟡',
      'info': '🔵'
    };
    
    statusIndicator.textContent = icons[type] || '⚪';
  }

  checkSolution() {
    const cssCode = document.getElementById('cssCode').value.toLowerCase();
    const htmlCode = document.getElementById('htmlCode').value;
    
    let score = 0;
    let feedback = [];
    let points = 0;
    
    // Vérifications pour la solution Flexbox
    if (cssCode.includes('display: flex') || cssCode.includes('display:flex')) {
      score += 25;
      feedback.push('✅ Vous avez utilisé display: flex sur la navbar');
    } else {
      feedback.push('❌ Il manque display: flex sur la navbar');
    }
    
    if (cssCode.includes('justify-content') && 
        (cssCode.includes('space-between') || cssCode.includes('space-around'))) {
      score += 25;
      feedback.push('✅ Vous avez utilisé justify-content pour espacer les éléments');
    } else {
      feedback.push('❌ Utilisez justify-content pour espacer les éléments');
    }
    
    if (cssCode.includes('align-items')) {
      score += 15;
      feedback.push('✅ Vous avez pensé à l\'alignement vertical avec align-items');
    }
    
    // Vérifier si le menu a flex: 1 ou flex-grow: 1
    if (cssCode.includes('flex: 1') || cssCode.includes('flex-grow: 1')) {
      score += 25;
      feedback.push('✅ Excellent ! Le menu s\'étend pour occuper l\'espace disponible');
    } else if (cssCode.includes('flex-grow')) {
      score += 15;
      feedback.push('⚠️ Vous utilisez flex-grow, essayez flex: 1 pour plus de simplicité');
    } else {
      feedback.push('❌ Faites en sorte que le menu s\'étende avec flex: 1');
    }
    
    // Bonus pour les détails
    if (cssCode.includes('gap')) {
      score += 10;
      feedback.push('🌟 Bonus : Vous avez utilisé gap pour espacer les éléments !');
    }
    
    // Calculer les points gagnés
    if (score >= 90) {
      points = 50;
      this.showSolutionFeedback('success', '🏆 Solution parfaite !', feedback, points);
    } else if (score >= 70) {
      points = 30;
      this.showSolutionFeedback('partial', '🥈 Très bien !', feedback, points);
    } else if (score >= 40) {
      points = 20;
      this.showSolutionFeedback('partial', '🥉 Bon début !', feedback, points);
    } else {
      points = 10;
      this.showSolutionFeedback('error', '📚 Continuez vos efforts !', feedback, points);
    }
    
    if (window.progressManager) {
      window.progressManager.addPoints(points);
    }
  }

  showSolutionFeedback(type, title, feedback, points) {
    const feedbackEl = document.getElementById('solutionFeedback');
    
    feedbackEl.innerHTML = `
      <div class="feedback-title">${title}</div>
      <ul style="margin: 15px 0; padding-left: 20px;">
        ${feedback.map(item => `<li style="margin: 8px 0;">${item}</li>`).join('')}
      </ul>
      <div class="feedback-points">+${points} points gagnés !</div>
    `;
    
    feedbackEl.className = `solution-feedback ${type}`;
    feedbackEl.style.display = 'block';
    
    // Scroller vers le feedback
    feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  resetChallenge() {
    // Remettre le code par défaut
    document.getElementById('htmlCode').value = `<nav class="navbar">
  <div class="logo">MonLogo</div>
  <ul class="menu">
    <li><a href="#">Accueil</a></li>
    <li><a href="#">À propos</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
  <button class="login-btn">Connexion</button>
</nav>`;

    document.getElementById('cssCode').value = `.navbar {
  display: /* À vous de jouer ! */;
  /* Ajoutez vos propriétés Flexbox ici */
  padding: 1rem 2rem;
  background: #2d3748;
  color: white;
}

.logo {
  font-weight: bold;
  font-size: 1.2rem;
  color: #667eea;
}

.menu {
  list-style: none;
  display: flex;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.menu a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.2s;
}

.menu a:hover {
  background: #4a5568;
}

.login-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}`;

    // Cacher le feedback
    document.getElementById('solutionFeedback').style.display = 'none';
    
    // Mettre à jour l'aperçu
    this.updatePreview();
  }

  closeChallenge() {
    document.getElementById('codeChallenge').style.display = 'none';
  }
}

/**
 * Gestionnaire de progression et points
 */
class ProgressManager {
  constructor() {
    this.userData = {
      points: 0,
      level: 'Rookie',
      visitedModules: new Set(),
      completedQuizzes: []
    };
  }

  init() {
    this.loadProgress();
    this.updateDisplay();
  }

  addPoints(amount) {
    this.userData.points += amount;
    this.checkLevelUp();
    this.updateDisplay();
    this.saveProgress();
    this.showPointsAnimation(amount);
  }

  checkLevelUp() {
    const levels = [
      { name: 'Rookie', min: 0, icon: '🌱' },
      { name: 'Flexbox Apprentice', min: 100, icon: '🏃‍♂️' },
      { name: 'Layout Architect', min: 300, icon: '🏗️' },
      { name: 'CSS Grid Master', min: 600, icon: '🎯' },
      { name: 'Flexbox Ninja', min: 1000, icon: '🥷' },
      { name: 'CSS Legend', min: 1500, icon: '👑' }
    ];

    const currentLevel = levels.reverse().find(level => this.userData.points >= level.min);
    
    if (currentLevel && currentLevel.name !== this.userData.level) {
      this.userData.level = currentLevel.name;
      this.showLevelUpAnimation(currentLevel);
    }
  }

  markModuleVisited(moduleId) {
    if (!this.userData.visitedModules.has(moduleId)) {
      this.userData.visitedModules.add(moduleId);
      this.addPoints(10);
    }
  }

  updateDisplay() {
    const pointsEl = document.getElementById('userPoints');
    const levelEl = document.querySelector('.level-text');
    const progressEl = document.getElementById('progressFill');

    if (pointsEl) pointsEl.textContent = `${this.userData.points} points`;
    if (levelEl) levelEl.textContent = this.userData.level;
    
    // Calculer le pourcentage de progression
    const levels = [0, 100, 300, 600, 1000, 1500];
    const currentLevelIndex = this.getCurrentLevelIndex();
    const currentMin = levels[currentLevelIndex] || 0;
    const nextMin = levels[currentLevelIndex + 1] || 2000;
    const progress = ((this.userData.points - currentMin) / (nextMin - currentMin)) * 100;
    
    if (progressEl) progressEl.style.width = `${Math.min(progress, 100)}%`;
  }

  getCurrentLevelIndex() {
    const levels = [
      { name: 'Rookie', min: 0 },
      { name: 'Flexbox Apprentice', min: 100 },
      { name: 'Layout Architect', min: 300 },
      { name: 'CSS Grid Master', min: 600 },
      { name: 'Flexbox Ninja', min: 1000 },
      { name: 'CSS Legend', min: 1500 }
    ];
    
    return levels.findIndex(level => level.name === this.userData.level);
  }

  showPointsAnimation(points) {
    const pointsEl = document.getElementById('userPoints');
    if (pointsEl) {
      pointsEl.style.transform = 'scale(1.2)';
      pointsEl.style.color = '#10b981';
      setTimeout(() => {
        pointsEl.style.transform = 'scale(1)';
        pointsEl.style.color = '';
      }, 300);
    }
  }

  showLevelUpAnimation(newLevel) {
    alert(`🎉 Level Up ! Vous êtes maintenant ${newLevel.name} ${newLevel.icon}`);
  }

  saveProgress() {
    const dataToSave = {
      ...this.userData,
      visitedModules: Array.from(this.userData.visitedModules)
    };
    localStorage.setItem('flexboxGamesProgress', JSON.stringify(dataToSave));
  }

  loadProgress() {
    const saved = localStorage.getItem('flexboxGamesProgress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.userData = {
          ...data,
          visitedModules: new Set(data.visitedModules || [])
        };
      } catch (e) {
        console.warn('Erreur lors du chargement de la progression:', e);
      }
    }
  }
}

/**
 * Gestionnaire de Quiz
 */
class QuizManager {
  constructor() {
    this.questions = [
      {
        id: 1,
        question: "Quelle propriété contrôle l'alignement sur l'axe principal en Flexbox ?",
        code: ".container {\n  display: flex;\n  /* Propriété pour centrer horizontalement ? */\n}",
        options: [
          { id: "a", text: "align-items", correct: false },
          { id: "b", text: "justify-content", correct: true },
          { id: "c", text: "text-align", correct: false },
          { id: "d", text: "align-content", correct: false }
        ],
        explanation: {
          correct: "✅ justify-content contrôle l'alignement sur l'axe principal. Par défaut (flex-direction: row), l'axe principal est horizontal.",
          incorrect: "❌ justify-content contrôle l'axe principal, align-items contrôle l'axe secondaire."
        }
      },
      {
        id: 2,
        question: "Que fait la propriété flex-grow: 2 sur un élément ?",
        options: [
          { id: "a", text: "L'élément devient 2 fois plus grand", correct: false },
          { id: "b", text: "L'élément prend 2 fois plus d'espace disponible que les autres", correct: true },
          { id: "c", text: "L'élément a une largeur de 2px", correct: false },
          { id: "d", text: "L'élément se duplique 2 fois", correct: false }
        ],
        explanation: {
          correct: "✅ flex-grow définit la proportion d'espace disponible que l'élément doit occuper.",
          incorrect: "❌ flex-grow ne définit pas une taille absolue mais une proportion relative."
        }
      },
      {
        id: 3,
        question: "Comment centrer parfaitement un élément avec Flexbox ?",
        code: ".container {\n  display: flex;\n  height: 100vh;\n  /* Ajouter les propriétés de centrage */\n}",
        options: [
          { id: "a", text: "text-align: center; vertical-align: middle;", correct: false },
          { id: "b", text: "justify-content: center; align-items: center;", correct: true },
          { id: "c", text: "margin: auto;", correct: false },
          { id: "d", text: "position: absolute; top: 50%; left: 50%;", correct: false }
        ],
        explanation: {
          correct: "✅ justify-content centre sur l'axe principal, align-items centre sur l'axe secondaire.",
          incorrect: "❌ Ces propriétés ne fonctionnent pas avec Flexbox ou ne centrent qu'un seul axe."
        }
      },
      {
        id: 4,
        question: "Que se passe-t-il avec flex-wrap: wrap ?",
        options: [
          { id: "a", text: "Les éléments se superposent", correct: false },
          { id: "b", text: "Les éléments passent à la ligne suivante si nécessaire", correct: true },
          { id: "c", text: "Les éléments disparaissent", correct: false },
          { id: "d", text: "Les éléments se redimensionnent automatiquement", correct: false }
        ],
        explanation: {
          correct: "✅ flex-wrap: wrap permet aux éléments de passer à la ligne suivante quand il n'y a plus de place.",
          incorrect: "❌ Sans wrap, les éléments essaient de rester sur une seule ligne et se compriment."
        }
      },
      {
        id: 5,
        question: "Quelle est la différence entre align-items et align-content ?",
        options: [
          { id: "a", text: "Aucune différence", correct: false },
          { id: "b", text: "align-items pour une ligne, align-content pour plusieurs lignes", correct: true },
          { id: "c", text: "align-items pour le texte, align-content pour les blocs", correct: false },
          { id: "d", text: "align-content est obsolète", correct: false }
        ],
        explanation: {
          correct: "✅ align-items aligne les éléments sur une ligne, align-content aligne les lignes entre elles (avec flex-wrap).",
          incorrect: "❌ Ces deux propriétés ont des rôles différents selon le nombre de lignes."
        }
      }
    ];
    
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.score = 0;
  }

  init() {
    // Initialisation si nécessaire
  }

  startQuiz() {
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.score = 0;
    this.showQuestion();
  }

  showQuestion() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    
    const question = this.questions[this.currentQuestionIndex];
    
    container.innerHTML = `
      <div class="quiz-question">
        <h4>Question ${this.currentQuestionIndex + 1}/5</h4>
        <p>${question.question}</p>
        
        ${question.code ? `<div class="quiz-code">${question.code}</div>` : ''}
        
        <div class="quiz-options">
          ${question.options.map(option => `
            <div class="quiz-option" data-option="${option.id}" onclick="selectOption('${option.id}')">
              <strong>${option.id.toUpperCase()}.</strong> ${option.text}
            </div>
          `).join('')}
        </div>
        
        <div class="quiz-navigation">
          <button class="quiz-nav-btn" onclick="previousQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''}>
            ← Précédent
          </button>
          <button class="quiz-nav-btn" id="nextBtn" onclick="nextQuestion()" disabled>
            ${this.currentQuestionIndex === 4 ? 'Terminer' : 'Suivant →'}
          </button>
        </div>
      </div>
    `;
    
    this.updateQuizProgress();
  }

  selectOption(optionId) {
    // Désélectionner toutes les options
    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.classList.remove('selected');
    });
    
    // Sélectionner l'option choisie
    const selectedOption = document.querySelector(`[data-option="${optionId}"]`);
    if (selectedOption) {
      selectedOption.classList.add('selected');
    }
    
    // Enregistrer la réponse
    this.answers[this.currentQuestionIndex] = optionId;
    
    // Activer le bouton suivant
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) nextBtn.disabled = false;
  }

  nextQuestion() {
    if (this.currentQuestionIndex < 4) {
      this.currentQuestionIndex++;
      this.showQuestion();
    } else {
      this.showResults();
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.showQuestion();
    }
  }

  showResults() {
    // Calculer le score
    this.score = 0;
    this.answers.forEach((answer, index) => {
      const question = this.questions[index];
      const correctOption = question.options.find(opt => opt.correct);
      if (answer === correctOption.id) {
        this.score++;
      }
    });

    // Calculer les points gagnés
    let pointsEarned = 0;
    if (this.score === 5) pointsEarned = 100;
    else if (this.score === 4) pointsEarned = 80;
    else if (this.score === 3) pointsEarned = 60;
    else if (this.score === 2) pointsEarned = 40;
    else if (this.score === 1) pointsEarned = 20;

    // Ajouter les points
    if (window.progressManager) {
      window.progressManager.addPoints(pointsEarned);
    }

    // Afficher les résultats
    const container = document.getElementById('quizContainer');
    if (!container) return;
    
    const percentage = (this.score / 5) * 100;
    
    let badge = '';
    let message = '';
    
    if (percentage >= 80) {
      badge = '🏆';
      message = 'Excellent ! Vous maîtrisez Flexbox !';
    } else if (percentage >= 60) {
      badge = '🥈';
      message = 'Très bien ! Quelques points à revoir.';
    } else if (percentage >= 40) {
      badge = '🥉';
      message = 'Pas mal ! Continuez à pratiquer.';
    } else {
      badge = '📚';
      message = 'Il faut réviser les bases de Flexbox.';
    }

    container.innerHTML = `
      <div class="quiz-results">
        <div class="quiz-badge">${badge}</div>
        <h3>${message}</h3>
        <div class="quiz-score-display">${this.score}/5</div>
        <p>Vous avez obtenu ${percentage}% de bonnes réponses</p>
        <p><strong>+${pointsEarned} points gagnés !</strong></p>
        
        <button class="quiz-restart-btn" onclick="startQuiz()">
          🔄 Refaire le Quiz
        </button>
        <button class="quiz-restart-btn" onclick="showTab('basics')">
          📖 Retour aux Modules
        </button>
      </div>
    `;
    
    this.updateQuizProgress();
  }

  updateQuizProgress() {
    const scoreEl = document.getElementById('quizScore');
    const questionEl = document.getElementById('currentQuestion');
    
    if (scoreEl) scoreEl.textContent = this.score;
    if (questionEl) questionEl.textContent = this.currentQuestionIndex + 1;
  }
}
