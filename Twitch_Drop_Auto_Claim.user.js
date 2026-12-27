// ==UserScript==
// @name            Twitch Drop Auto Claim + Channel Points
// @name:ru         Автоматическое получение Twitch Drops и баллы канала
// @namespace       https://openuserjs.org/scripts/sx007/Twitch_Drop_Auto_Claim
// @version         0.2.1
// @author          sx007 (Хлибец Иван)
// @description     The script helps to automatically accept (Claim) Twitch Drop And Channel Points
// @description:ru  Скрипт помогает автоматически принимать (получать) Twitch Drops и баллы канала
// @homepage        https://github.com/sx007/Twitch_Drop_Auto_Claim
// @icon            data:image/png;base64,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
// @icon64          data:image/png;base64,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
// @updateURL       https://raw.githubusercontent.com/sx007/Twitch_Drop_Auto_Claim/refs/heads/main/Twitch_Drop_Auto_Claim.user.js
// @downloadURL     https://raw.githubusercontent.com/sx007/Twitch_Drop_Auto_Claim/refs/heads/main/Twitch_Drop_Auto_Claim.user.js
// @supportURL      https://github.com/sx007/Twitch_Drop_Auto_Claim/issues
// @match           https://www.twitch.tv/*
// @match           https://www.twitch.tv/drops/inventory*
// @run-at          document-end
// @license         MIT
// @copyright       2026, sx007 (https://github.com/sx007)
// ==/UserScript==

(function() {
    'use strict';
    //Конфигурация слежения
    const configMutat = {
        childList: true,
        subtree: true
    };

    //Флаг перезагрузки наружу, для предотвращения дублирование таймеров
    let isReloadTimerSet = false;
    let isClaimingPoints = false;

    const onMutate = function (mutationsList, observer) {
        //Проверяем, изменилось ли вообще что-то существенное на странице
        let hasRelevantNodes = false;
        for (const mutation of mutationsList) {
            if (mutation.addedNodes.length > 0) {
                hasRelevantNodes = true;
                break;
            }
        }
        //Если не было добавлено новых элементов
        if (!hasRelevantNodes) return;

        //Лог с актуальным временем
        const log = (msg) => console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);

        //Сбор баллов канала
        const bonusIcon = document.querySelector('.claimable-bonus__icon');
        if (bonusIcon && !isClaimingPoints) {
            isClaimingPoints = true;
            bonusIcon.click();
            log("Получены баллы канала");

            setTimeout(() => {
                isClaimingPoints = false;
            }, Math.random() * 1000 + 2000);
        }

        //Сбор в Инвентаре
        const inventoryComp = document.querySelector('.inventory-campaign-info');
        if (inventoryComp) {
            //Запускаем таймер перезагрузки 1 раз, а не при каждом изменении
            if (!isReloadTimerSet) {
                isReloadTimerSet = true;
                setTimeout(() => window.location.reload(), 5 * 60 * 1000);
                log("Запущен 5-минутный таймер обновления страницы инвентаря");
            }

            //Ищем только кнопки внутри инвентаря
            const claimButtons = document.querySelectorAll('div.inventory-max-width button[class*="ScCoreButton-sc-"]');
            if (claimButtons.length > 0) {
                claimButtons.forEach(button => {
                    button.click();
                    log("Нажали Получить дроп в инвентаре");
                });
            }
        }

        //Старая версия принятия дропсов
        const blockInfo = document.querySelector('[data-test-selector="chat-private-callout-queue__callout-container"]');
        if (blockInfo) {
            const chatTitleLink = blockInfo.querySelector('div.chat-private-callout__header-segment a[href="/inventory"]');
            const listButChat = blockInfo.querySelector('div.chat-private-callout__header-segment button');

            if (chatTitleLink && listButChat) {
                listButChat.click();
                log("Получить дропс (старая версия)");

                //Закрываем уведомление через 3 сек
                setTimeout(() => {
                    const closeButChat = document.querySelector('.chat-input-tray__open button');
                    if (closeButChat) {
                        closeButChat.click();
                        log("Уведомление закрыто (старая версия)");
                    }
                }, 3000);
            }
        }

        //Новая версия принятия дропсов
        //Ищем: сначала контейнер чата, затем кнопку внутри него
        const chatInput = document.querySelector('div[class*="chat-input"]');
        if (chatInput) {
            const dropMsgNew = chatInput.querySelector('div[class*="containerClickable--"]');
            if (dropMsgNew) {
                //Кликаем 1 раз по кнопке
                if (!dropMsgNew.dataset.clicked) {
                    dropMsgNew.dataset.clicked = "true";
                    //Через 3 секунды после появления нажимаем на получение
                    setTimeout(() => {
                        if (dropMsgNew) {
                            dropMsgNew.click();
                            log("Получить дропс (новая версия)");
                        }
                    }, 3000);
                }
            }
        }
    };

    //Запуск обсервера
    if (typeof MutationObserver !== 'undefined') {
        console.log("MutationObserver поддерживается браузером");
        const observer = new MutationObserver(onMutate);
        observer.observe(document.body, configMutat);
    }
})();
