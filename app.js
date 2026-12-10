/**
 * Safe Comments Board - application logic
 */

(function () {
    'use strict';

    var form = document.getElementById('comment-form');
    var nameInput = document.getElementById('name');
    var commentInput = document.getElementById('comment');
    var nameError = document.getElementById('name-error');
    var commentError = document.getElementById('comment-error');
    var commentsList = document.getElementById('comments-list');
    var counter = document.getElementById('counter');

    var commentCount = 0;

    /**
     * Validate the name field.
     * Returns error message string or empty string if valid.
     */
    function validateName(value) {
        var trimmed = value.trim();
        if (trimmed.length === 0) {
            return 'Имя не может быть пустым.';
        }
        if (trimmed.length < 2) {
            return 'Имя должно содержать минимум 2 символа.';
        }
        if (trimmed.length > 30) {
            return 'Имя не может превышать 30 символов.';
        }
        return '';
    }

    /**
     * Validate the comment field.
     * Returns error message string or empty string if valid.
     */
    function validateComment(value) {
        var trimmed = value.trim();
        if (trimmed.length === 0) {
            return 'Комментарий не может быть пустым.';
        }
        if (trimmed.length > 200) {
            return 'Комментарий не может превышать 200 символов.';
        }
        return '';
    }

    /**
     * Clear all validation errors.
     */
    function clearErrors() {
        nameError.textContent = '';
        commentError.textContent = '';
    }

    /**
     * Update the total comment counter display.
     */
    function updateCounter() {
        counter.textContent = commentCount;
    }

    /**
     * Get current time formatted as HH:MM:SS.
     */
    function getCurrentTime() {
        var now = new Date();
        var h = String(now.getHours()).padStart(2, '0');
        var m = String(now.getMinutes()).padStart(2, '0');
        var s = String(now.getSeconds()).padStart(2, '0');
        return h + ':' + m + ':' + s;
    }

    /**
     * Create a new comment DOM element and append it to the list.
     * Uses textContent for safe output (no innerHTML).
     */
    function addCommentToDOM(author, text) {
        commentCount++;
        var li = document.createElement('li');
        li.className = 'comment-item';
        li.setAttribute('data-index', commentCount);

        var contentDiv = document.createElement('div');
        contentDiv.className = 'comment-content';

        var numSpan = document.createElement('span');
        numSpan.className = 'comment-number';
        numSpan.textContent = '#' + commentCount + ' ';

        var authorP = document.createElement('p');
        authorP.className = 'comment-author';
        authorP.textContent = author.trim();

        var timeP = document.createElement('p');
        timeP.className = 'comment-time';
        timeP.textContent = getCurrentTime();

        var textP = document.createElement('p');
        textP.className = 'comment-text';
        textP.textContent = text.trim();

        contentDiv.appendChild(numSpan);
        contentDiv.appendChild(authorP);
        contentDiv.appendChild(timeP);
        contentDiv.appendChild(textP);

        var deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '\u00D7';
        deleteBtn.setAttribute('aria-label', 'Удалить комментарий');
        deleteBtn.addEventListener('click', function () {
            commentsList.removeChild(li);
            commentCount--;
            updateCounter();
        });

        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);

        commentsList.appendChild(li);
        updateCounter();
    }

    /**
     * Form submit handler. Prevents page reload, validates input,
     * and adds the comment securely via textContent.
     */
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        clearErrors();

        var nameVal = nameInput.value;
        var commentVal = commentInput.value;

        var nameErr = validateName(nameVal);
        var commentErr = validateComment(commentVal);

        if (nameErr || commentErr) {
            if (nameErr) {
                nameError.textContent = nameErr;
            }
            if (commentErr) {
                commentError.textContent = commentErr;
            }
            return;
        }

        // Safe output: using textContent, not innerHTML
        addCommentToDOM(nameVal, commentVal);

        // Clear form fields on success
        nameInput.value = '';
        commentInput.value = '';
    });
})();
