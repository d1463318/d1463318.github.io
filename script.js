const BOARD_SIZE = 15;
let currentPlayer = 'black'; // 'black' 或 'white'
let gameActive = true;
let boardData = []; // 二維陣列儲存盤面狀態

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    boardElement.innerHTML = ''; // 清空棋盤 DOM
    boardData = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
    currentPlayer = 'black';
    gameActive = true;
    updateStatusDisplay();

    // 產生 15x15 的格線
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener('click', handleCellClick);
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(event) {
    if (!gameActive) return;

    const cell = event.currentTarget;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    // 如果已經有棋子就不做動作
    if (boardData[row][col] !== null) return;

    // 落子邏輯
    boardData[row][col] = currentPlayer;
    cell.classList.add('has-piece');
    
    // 建立棋子元素
    const piece = document.createElement('div');
    piece.classList.add('piece', currentPlayer);
    cell.appendChild(piece);

    // 檢查勝負
    if (checkWin(row, col)) {
        gameActive = false;
        const winner = currentPlayer === 'black' ? '黑子' : '白子';
        statusElement.innerHTML = `<span class="win-text">遊戲結束！🎉 ${winner} 獲勝！</span>`;
        return;
    }

    // 檢查平局
    if (checkDraw()) {
        gameActive = false;
        statusElement.innerHTML = `<span style="color: #7f8c8d">和局！棋盤已滿。</span>`;
        return;
    }

    // 換手
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    updateStatusDisplay();
}

function updateStatusDisplay() {
    const playerText = currentPlayer === 'black' ? '黑子' : '白子';
    const playerClass = currentPlayer === 'black' ? 'black-text' : 'white-text';
    statusElement.innerHTML = `當前輪到：<span id="current-player" class="${playerClass}">${playerText}</span>`;
}

function checkWin(row, col) {
    // 定義四個方向：水平、垂直、主對角線、副對角線
    const directions = [
        [[0, 1], [0, -1]],  // 左到右
        [[1, 0], [-1, 0]],  // 上到下
        [[1, 1], [-1, -1]], // 左上到右下
        [[1, -1], [-1, 1]]  // 右上到左下
    ];

    const player = boardData[row][col];

    for (let axis of directions) {
        let count = 1; // 包含自己剛落的子
        
        for (let dir of axis) {
            let r = row + dir[0];
            let c = col + dir[1];
            
            // 往同一個方向不斷找，條件：沒有越界且是同色的棋子
            while (
                r >= 0 && r < BOARD_SIZE && 
                c >= 0 && c < BOARD_SIZE && 
                boardData[r][c] === player
            ) {
                count++;
                r += dir[0];
                c += dir[1];
            }
        }

        // 任一方向連成 5 顆（或以上）即獲勝
        if (count >= 5) {
            return true;
        }
    }
    return false;
}

function checkDraw() {
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            if (boardData[r][c] === null) {
                return false; // 還沒滿
            }
        }
    }
    return true; // 全部滿了也沒有人贏
}

// 綁定重新開始按鈕事件
restartBtn.addEventListener('click', initGame);

// 初始化第一次遊戲
initGame();
