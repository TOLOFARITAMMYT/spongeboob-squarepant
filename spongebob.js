    // Get DOM elements
        const leftPupil = document.getElementById('left-pupil');
        const rightPupil = document.getElementById('right-pupil');
        const mouth = document.getElementById('mouth');
        const nose = document.getElementById('nose');
        const leftArm = document.getElementById('left-arm');
        const rightArm = document.getElementById('right-arm');
        const expressionText = document.getElementById('expression-text');
        const eyeSlider = document.getElementById('eye-slider');
        const eyePositionText = document.getElementById('eye-position-text');
        
        // Expression buttons
        const happyBtn = document.getElementById('happy-btn');
        const sadBtn = document.getElementById('sad-btn');
        const surprisedBtn = document.getElementById('surprised-btn');
        const sillyBtn = document.getElementById('silly-btn');
        
        // Action buttons
        const blinkBtn = document.getElementById('blink-btn');
        const jumpBtn = document.getElementById('jump-btn');
        const spinBtn = document.getElementById('spin-btn');
        const waveBtn = document.getElementById('wave-btn');
        
        // SpongeBob's body for animations
        const spongebobBody = document.querySelector('.body');
        
        // Eye control slider
        eyeSlider.addEventListener('input', function() {
            const position = parseInt(this.value);
            let eyeText = "Center";
            
            // Move pupils based on slider value
            if (position < 40) {
                leftPupil.style.left = "5px";
                rightPupil.style.left = "5px";
                eyeText = "Left";
            } else if (position > 60) {
                leftPupil.style.left = "40px";
                rightPupil.style.left = "40px";
                eyeText = "Right";
            } else {
                leftPupil.style.left = "22px";
                rightPupil.style.left = "22px";
                eyeText = "Center";
            }
            
            eyePositionText.textContent = eyeText;
        });
        
        // Expression functions
        happyBtn.addEventListener('click', function() {
            mouth.style.height = "70px";
            mouth.style.borderRadius = "0 0 80px 80px";
            mouth.style.backgroundColor = "#FF6B6B";
            expressionText.textContent = "I'm ready! I'm ready! Happy as a clam in Bikini Bottom!";
            changeExpressionColor('happy');
        });
        
        sadBtn.addEventListener('click', function() {
            mouth.style.height = "40px";
            mouth.style.borderRadius = "0 0 40px 40px";
            mouth.style.backgroundColor = "#4A90E2";
            expressionText.textContent = "Oh, barnacles! I feel so sad today...";
            changeExpressionColor('sad');
        });
        
        surprisedBtn.addEventListener('click', function() {
            mouth.style.height = "90px";
            mouth.style.width = "100px";
            mouth.style.left = "100px";
            mouth.style.borderRadius = "50%";
            mouth.style.backgroundColor = "#FF6B6B";
            expressionText.textContent = "Sweet Neptune! What was that?";
            changeExpressionColor('surprised');
            
            // Reset mouth after a delay
            setTimeout(() => {
                mouth.style.width = "160px";
                mouth.style.left = "70px";
            }, 1000);
        });
        
        sillyBtn.addEventListener('click', function() {
            mouth.style.height = "60px";
            mouth.style.borderRadius = "50% 50% 0 0";
            mouth.style.backgroundColor = "#FF9E6B";
            expressionText.textContent = "I'm a goofy goober! Yeah! *giggles*";
            changeExpressionColor('silly');
            
            // Make nose wiggle
            nose.classList.add('shake');
            setTimeout(() => {
                nose.classList.remove('shake');
            }, 500);
        });
        
        // Action functions
        blinkBtn.addEventListener('click', function() {
            const eyes = document.querySelectorAll('.eye');
            eyes.forEach(eye => {
                eye.classList.add('blink');
                setTimeout(() => {
                    eye.classList.remove('blink');
                }, 300);
            });
            expressionText.textContent = "Blink blink! Did you see that?";
        });
        
        jumpBtn.addEventListener('click', function() {
            spongebobBody.classList.add('jump');
            expressionText.textContent = "Wheee! Jumping like a jellyfish!";
            
            setTimeout(() => {
                spongebobBody.classList.remove('jump');
            }, 500);
        });
        
        spinBtn.addEventListener('click', function() {
            spongebobBody.classList.add('spin');
            expressionText.textContent = "Whoa! I'm getting dizzy!";
            
            setTimeout(() => {
                spongebobBody.classList.remove('spin');
            }, 1000);
        });
        
        waveBtn.addEventListener('click', function() {
            leftArm.style.transform = "rotate(60deg)";
            rightArm.style.transform = "rotate(-60deg)";
            expressionText.textContent = "Hi there! Welcome to Bikini Bottom!";
            
            setTimeout(() => {
                leftArm.style.transform = "rotate(30deg)";
                rightArm.style.transform = "rotate(-30deg)";
            }, 500);
            
            // Wave a few times
            let waveCount = 0;
            const waveInterval = setInterval(() => {
                if (waveCount % 2 === 0) {
                    leftArm.style.transform = "rotate(10deg)";
                    rightArm.style.transform = "rotate(-50deg)";
                } else {
                    leftArm.style.transform = "rotate(50deg)";
                    rightArm.style.transform = "rotate(-10deg)";
                }
                
                waveCount++;
                if (waveCount > 5) {
                    clearInterval(waveInterval);
                    leftArm.style.transform = "rotate(30deg)";
                    rightArm.style.transform = "rotate(-30deg)";
                }
            }, 200);
        });
        
        // Function to change expression color
        function changeExpressionColor(expression) {
            const body = document.querySelector('.body');
            
            // Remove any existing expression classes
            body.classList.remove('happy-color', 'sad-color', 'surprised-color', 'silly-color');
            
            // Add the appropriate class
            if (expression === 'happy') {
                body.classList.add('happy-color');
            } else if (expression === 'sad') {
                body.classList.add('sad-color');
            } else if (expression === 'surprised') {
                body.classList.add('surprised-color');
            } else if (expression === 'silly') {
                body.classList.add('silly-color');
            }
        }
        
        // Add CSS for expression colors
        const style = document.createElement('style');
        style.innerHTML = `
            .happy-color { background-color: #FFE135 !important; }
            .sad-color { background-color: #E0E0E0 !important; }
            .surprised-color { background-color: #FFFACD !important; }
            .silly-color { background-color: #FFD700 !important; }
        `;
        document.head.appendChild(style);
        
        // Make pupils follow mouse movement on the character
        document.querySelector('.spongebob').addEventListener('mousemove', (e) => {
            const rect = e.target.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            // Only move pupils when mouse is over the character
            if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
                const pupilX = Math.min(Math.max((x / 100) * 40, 5), 40);
                leftPupil.style.left = `${pupilX}px`;
                rightPupil.style.left = `${pupilX}px`;
                
                const pupilY = Math.min(Math.max((y / 100) * 40, 15), 45);
                leftPupil.style.top = `${pupilY}px`;
                rightPupil.style.top = `${pupilY}px`;
                
                // Update slider position
                let sliderPos = 50;
                if (pupilX < 15) sliderPos = 25;
                else if (pupilX > 30) sliderPos = 75;
                else sliderPos = 50;
                
                eyeSlider.value = sliderPos;
                eyePositionText.textContent = pupilX < 15 ? "Left" : pupilX > 30 ? "Right" : "Center";
            }
        });
        
        // Initialize with happy expression
        happyBtn.click();
        
        // Randomly blink eyes every few seconds
        setInterval(() => {
            if (Math.random() > 0.7) {
                const eyes = document.querySelectorAll('.eye');
                eyes.forEach(eye => {
                    eye.classList.add('blink');
                    setTimeout(() => {
                        eye.classList.remove('blink');
                    }, 300);
                });
            }
        }, 3000);