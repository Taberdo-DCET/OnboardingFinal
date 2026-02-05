document.addEventListener('DOMContentLoaded', () => {
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const stepSuccess = document.getElementById('stepSuccess');
    const progressContainer = document.getElementById('progressContainer');
    const progressFill = document.getElementById('progressFill');
    const pageIndicator = document.getElementById('pageIndicator');
    const returnBtn = document.getElementById('returnBtn');
    const btnNext = document.getElementById('btnNext');
    const formStep2 = document.getElementById('formStep2');
    
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword');
    
    const reqLength = document.getElementById('req-length');
    const reqComplexity = document.getElementById('req-complexity');
    
    const errorToast = document.getElementById('errorToast');

    const dropdownTrigger = document.getElementById('dropdownTrigger');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const selectedText = document.getElementById('selectedText');
    const selectedFlag = document.getElementById('selectedFlag');

    let currentStep = 1;

    dropdownTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
        dropdownMenu.classList.add('hidden');
    });

    dropdownMenu.querySelectorAll('li').forEach(item => {
        item.addEventListener('click', () => {
            const value = item.getAttribute('data-value');
            const text = item.textContent.trim();
            const svgHTML = item.querySelector('svg').outerHTML;

            selectedText.textContent = text;
            if(selectedFlag) selectedFlag.innerHTML = svgHTML;
            
            dropdownMenu.classList.add('hidden');
        });
    });

    passwordInput.addEventListener('input', updatePasswordRequirements);

    function updatePasswordRequirements() {
        const val = passwordInput.value;
        
        if (val.length === 0) {
            setReqStatus(reqLength, 'default');
        } else if (val.length >= 8) {
            setReqStatus(reqLength, 'success');
        } else {
            setReqStatus(reqLength, 'error');
        }

        const hasNum = /\d/.test(val);
        const hasUpper = /[A-Z]/.test(val);
        const hasLower = /[a-z]/.test(val);
        const isComplex = hasNum && hasUpper && hasLower;

        if (val.length === 0) {
            setReqStatus(reqComplexity, 'default');
        } else if (isComplex) {
            setReqStatus(reqComplexity, 'success');
        } else {
            setReqStatus(reqComplexity, 'error');
        }
    }

    function setReqStatus(element, status) {
        element.classList.remove('default', 'success', 'error');
        element.classList.add(status);
    }

    btnNext.addEventListener('click', () => {
        const password = passwordInput.value;
        const confirm = confirmInput.value;
        
        const isLengthValid = password.length >= 8;
        const isComplexValid = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])/.test(password);

        if (!isLengthValid || !isComplexValid) {
             updatePasswordRequirements();
             return; 
        }

        if (password !== confirm) {
            showErrorToast();
            return;
        }

        currentStep = 2;
        updateUI();
    });

    returnBtn.addEventListener('click', (e) => {
        e.preventDefault();
        currentStep = 1;
        updateUI();
    });

    formStep2.addEventListener('submit', (e) => {
        e.preventDefault();
        currentStep = 3;
        updateUI();
    });

    function updateUI() {
        if (currentStep === 1) {
            step1.classList.remove('hidden');
            step2.classList.add('hidden');
            stepSuccess.classList.add('hidden');
            progressFill.style.width = '50%';
            pageIndicator.textContent = 'Page 1 of 2';
            returnBtn.classList.add('hidden');
            progressContainer.style.display = 'block';
        } else if (currentStep === 2) {
            step1.classList.add('hidden');
            step2.classList.remove('hidden');
            stepSuccess.classList.add('hidden');
            progressFill.style.width = '100%';
            pageIndicator.textContent = 'Page 2 of 2';
            returnBtn.classList.remove('hidden');
            progressContainer.style.display = 'block';
        } else if (currentStep === 3) {
            step1.classList.add('hidden');
            step2.classList.add('hidden');
            stepSuccess.classList.remove('hidden');
            progressContainer.style.display = 'none';
        }
    }

    function showErrorToast() {
        errorToast.classList.remove('hidden');
        
        setTimeout(() => {
            errorToast.classList.add('hidden');
        }, 3000);
    }

    window.toggleVisibility = function(fieldId) {
        const input = document.getElementById(fieldId);
        const icon = input.nextElementSibling.querySelector('svg');
        if (input.type === 'password') {
            input.type = 'text';
            icon.style.opacity = '0.5'; 
        } else {
            input.type = 'password';
            icon.style.opacity = '1';
        }
    };
});