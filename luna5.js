document.addEventListener('DOMContentLoaded', function() {
    // ===== DOM Elements =====
    const animateBtn = document.getElementById('animate-btn');
    const matches = document.querySelectorAll('.match');
    const connectors = document.querySelectorAll('.connector');
    const tournamentFlow = document.querySelector('.tournament-flow');
    

    
    let winners = {
        prelim1: [],
        prelim2: [],
        prelim3: [],
        quarter: [],
        semi: [],
        final: null
    };
    
    // ===== Initialize Teams =====
    function initializeTeams() {
        const prelimMatches = document.querySelectorAll('.prelim1, .prelim2, .prelim3');
        
        prelimMatches.forEach((match, index) => {
            const teamIndex = index % teams.length;
            match.textContent = teams[teamIndex];
            match.dataset.team = teams[teamIndex];
        });
    }
    
    // ===== Click to Select Winner =====
    function setupMatchClicks() {
        matches.forEach(match => {
            match.addEventListener('click', function() {
                if (this.classList.contains('winner')) return;
                
                // Remove winner from same round
                const round = this.className.split(' ')[1];
                document.querySelectorAll(`.${round}`).forEach(m => {
                    m.classList.remove('winner');
                });
                
                this.classList.add('winner');
                advanceWinner(this, round);
            });
        });
    }
    
    // ===== Advance Winner to Next Round =====
    function advanceWinner(match, round) {
        const team = match.dataset.team;
        
        switch(round) {
            case 'prelim1':
            case 'prelim2':
            case 'prelim3':
                winners[round].push(team);
                if (winners[round].length === 2) {
                    updateQuarterFinalists(round);
                }
                break;
                
            case 'quarter':
                winners.quarter.push(team);
                if (winners.quarter.length === 2) {
                    updateSemiFinalists();
                }
                break;
                
            case 'semi':
                winners.semi.push(team);
                if (winners.semi.length === 2) {
                    updateFinalists();
                }
                break;
                
            case 'final':
                winners.final = team;
                declareChampion();
                break;
        }
    }
    
    // ===== Update Bracket =====
    function updateQuarterFinalists(round) {
        const nextRound = round === 'prelim3' ? 'quarter' : 'prelim' + (parseInt(round.slice(-1)) + 1);
        const nextMatches = document.querySelectorAll(`.${nextRound}`);
        
        nextMatches.forEach((match, index) => {
            if (!match.dataset.team && winners[round][index]) {
                match.textContent = winners[round][index];
                match.dataset.team = winners[round][index];
                match.style.animation = 'neon-pop 0.5s';
                setTimeout(() => match.style.animation = '', 500);
            }
        });
    }
    
    function updateSemiFinalists() {
        const semiMatches = document.querySelectorAll('.semi');
        
        semiMatches.forEach((match, index) => {
            if (!match.dataset.team && winners.quarter[index * 2]) {
                // Simulate random winner from quarter pairs
                const randomWinner = Math.random() > 0.5 ? 
                    winners.quarter[index * 2] : winners.quarter[index * 2 + 1];
                
                match.textContent = randomWinner;
                match.dataset.team = randomWinner;
                winners.semi.push(randomWinner);
                
                // Animate
                match.style.animation = 'neon-pop 0.5s';
                setTimeout(() => match.style.animation = '', 500);
            }
        });
    }
    
    function updateFinalists() {
        const finalMatch = document.querySelector('.final');
        
        if (!finalMatch.dataset.team && winners.semi.length === 2) {
            // Simulate random winner from semi-finalists
            const randomWinner = Math.random() > 0.5 ? winners.semi[0] : winners.semi[1];
            
            finalMatch.textContent = randomWinner;
            finalMatch.dataset.team = randomWinner;
            winners.final = randomWinner;
            
            // Animate
            finalMatch.style.animation = 'neon-pop 0.5s';
            setTimeout(() => finalMatch.style.animation = '', 500);
        }
    }
    
    function declareChampion() {
        if (winners.final) {
            const finalMatch = document.querySelector('.final');
            finalMatch.textContent = `🏆 ${winners.final} 🏆`;
            
            // Confetti effect
            for (let i = 0; i < 100; i++) {
                createConfetti();
            }
        }
    }
    
    // ===== Animation Functions =====
    function animateTournament() {
        resetTournament();
        
        const rounds = [
            '.prelim1', '.prelim2', '.prelim3',
            '.quarter', '.semi', '.final'
        ];
        
        rounds.forEach((roundClass, roundIndex) => {
            setTimeout(() => {
                const matches = document.querySelectorAll(roundClass);
                
                matches.forEach((match, matchIndex) => {
                    setTimeout(() => {
                        match.classList.add('highlight');
                        
                        // Auto-select random winner after highlighting
                        setTimeout(() => {
                            if (!match.classList.contains('winner')) {
                                match.click(); // Simulate click to select winner
                            }
                        }, 800);
                        
                        setTimeout(() => {
                            match.classList.remove('highlight');
                        }, 1500);
                    }, matchIndex * 300);
                });
            }, roundIndex * 2000);
        });
    }
    
    function resetTournament() {
        // Clear winners
        winners = {
            prelim1: [],
            prelim2: [],
            prelim3: [],
            quarter: [],
            semi: [],
            final: null
        };
        
        // Reset matches
        matches.forEach(match => {
            match.classList.remove('winner', 'highlight');
            if (!match.classList.contains('prelim1') && 
                !match.classList.contains('prelim2') && 
                !match.classList.contains('prelim3')) {
                match.textContent = match.classList.contains('final') ? 'Champion' : 
                                    match.classList.contains('semi') ? 'SF ' + (Array.from(matches).indexOf(match) - 12) : 
                                    'QF ' + (Array.from(matches).indexOf(match) - 8);
                match.removeAttribute('data-team');
            }
        });
    }
    
    // ===== Confetti Effect =====
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
    
    function getRandomColor() {
        const colors = [
            '#ff2a6d', '#05d9e8', '#d300c5', 
            '#00ff9d', '#f9f002', '#ff8a05'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // ===== Initialize =====
    initializeTeams();
    setupMatchClicks();
    
    animateBtn.addEventListener('click', function() {
        this.disabled = true;
        animateTournament();
        
        // Re-enable button after animation completes
        setTimeout(() => {
            this.disabled = false;
        }, 15000);
    });
});