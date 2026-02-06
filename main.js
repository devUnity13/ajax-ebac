$(document).ready(function () {
    const username = 'devUnity13';

    $.ajax({
        url: `https://api.github.com/users/${username}`,
        method: 'GET',
        success: function (dados) {

            $('.profile-avatar').attr('src', dados.avatar_url);
            $('.profile-name').text(dados.name || 'Sem nome');
            $('.profile-username').text(`@${dados.login}`);

            const items = $('.numbers-item');

            $(items[0]).contents().last()[0].textContent = dados.public_repos;
            $(items[1]).contents().last()[0].textContent = dados.followers;
            $(items[2]).contents().last()[0].textContent = dados.following;

            $('.profile-link')
                .attr('href', dados.html_url)
                .attr('target', '_blank');

        },
        error: function () {
            alert('Erro ao carregar dados do GitHub');
        }
    });
});
