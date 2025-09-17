function changeStyleSheet() {
    var link = document.getElementById('default-style');
    
    if (link.getAttribute('href') === 'style1.css') {
        link.setAttribute('href', 'style2.css'); // Switch to alternate style sheet
    } else {
        link.setAttribute('href', 'style1.css'); // Switch back to the initial style sheet
    }
}
