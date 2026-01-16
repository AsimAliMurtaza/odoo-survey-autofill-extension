// content.js
function fillSurvey(mode) {
    const questions = document.querySelectorAll('.js_question-wrapper');
    
    if (questions.length === 0) {
        console.log("Searching for survey questions...");
        // If not found, try again in 500ms (helps with slow AJAX loads)
        setTimeout(() => fillSurvey(mode), 500);
        return;
    }

    questions.forEach((question) => {
        const options = question.querySelectorAll('input[type="radio"]');
        if (options.length === 0) return;

        let targetIndex;
        if (mode === 'random') {
            // Index 0=5, 1=4, 2=3. Keeps it positive.
            targetIndex = Math.floor(Math.random() * 3); 
        } else {
            targetIndex = mode;
        }

        // Apply selection
        const selectedOption = options[Math.min(targetIndex, options.length - 1)];
        if (selectedOption) {
            selectedOption.checked = true; // Set state
            selectedOption.click();        // Trigger Odoo's internal JS listeners
        }
    });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fill") {
        fillSurvey(request.mode);
        sendResponse({status: "filling started"});
    }
});