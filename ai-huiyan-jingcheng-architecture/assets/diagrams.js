(function () {
  var fontStack = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif';

  if (typeof mermaid === 'undefined') {
    var blocks = document.querySelectorAll('.mermaid');
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].textContent = '图表库加载失败，请确认 _shared/js/mermaid.min.js 存在。';
    }
    return;
  }

  mermaid.initialize({
    startOnLoad: true,
    securityLevel: 'loose',
    theme: 'base',
    themeVariables: {
      fontFamily: fontStack,
      fontSize: '14px',
      primaryColor: '#f0efff',
      primaryTextColor: '#17171c',
      primaryBorderColor: '#4b3fe3',
      secondaryColor: '#e9f5f2',
      secondaryTextColor: '#0a4d43',
      secondaryBorderColor: '#0e7c6b',
      tertiaryColor: '#fbfbf9',
      tertiaryTextColor: '#17171c',
      tertiaryBorderColor: '#cfcfc8',
      lineColor: '#8a8a95',
      textColor: '#17171c',
      mainBkg: '#f0efff',
      nodeBorder: '#4b3fe3',
      clusterBkg: '#fbfbf9',
      clusterBorder: '#dcdcd4',
      edgeLabelBackground: '#ffffff',
      actorBkg: '#f0efff',
      actorBorder: '#4b3fe3',
      actorTextColor: '#17171c',
      signalColor: '#62626e',
      signalTextColor: '#17171c',
      labelBoxBkgColor: '#f0efff',
      labelBoxBorderColor: '#4b3fe3',
      labelTextColor: '#17171c',
      noteBkgColor: '#e9f5f2',
      noteBorderColor: '#0e7c6b',
      noteTextColor: '#0a4d43',
      loopTextColor: '#17171c'
    },
    flowchart: {
      htmlLabels: true,
      curve: 'basis',
      useMaxWidth: true,
      nodeSpacing: 34,
      rankSpacing: 48,
      padding: 14
    },
    mindmap: {
      padding: 10,
      maxNodeWidth: 260,
      useMaxWidth: false
    },
    sequence: {
      useMaxWidth: true,
      actorMargin: 70,
      messageMargin: 38,
      noteMargin: 12,
      mirrorActors: false
    },
    state: {
      useMaxWidth: true
    }
  });
})();
