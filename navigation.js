document.addEventListener('DOMContentLoaded', function() {
    var accountIcon = document.getElementById('header-account-icon');
    if (accountIcon) {
        accountIcon.addEventListener('click', function() {
            window.location.href = 'account.html';
        });
    }
});
