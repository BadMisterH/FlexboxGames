/**
 * Classe pour gérer les onglets de l'interface
 */
class TabManager {
  /**
   * Affiche l'onglet spécifié et masque les autres
   * @param {string} tabName - Le nom de l'onglet à afficher
   * @param {Event} event - L'événement de clic
   */
  static showTab(tabName, event) {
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
    window.showTab = TabManager.showTab;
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
  
  // Initialiser le gestionnaire Cloudflare
  const cloudflareManager = new CloudflareScriptManager();
  cloudflareManager.init();
});
