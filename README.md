# Автоматическое получение Twitch Drops (Twitch Drop Auto Claim) и баллов канала (Channel Points)

Проект был перенесён из https://openuserjs.org/scripts/sx007/Twitch_Drop_Auto_Claim

| Описание (RU) | Description (EN) |
| --- | --- |
| - Автоматически нажимает кнопку "Принять" у Twitch Drop, которые появляются в чате трансляции и собирает баллы канала. | - Automatically clicks the "Claim" button on the Twitch Drop that appears in the broadcast chat and Channel Points. |

***

| Инструкция (RU) | Instructions (EN) |
| --- | --- |
| - Заходим на канал, где включен Twitch Drop. | - We go to the channel where Twitch Drop is enabled. |
| - Запускаем трансляцию онлайн с отображением чата. | - We start the broadcast online with the chat display. |
| - Когда настанет время и появится уведомление Twitch Drop в чате, скрипт автоматически нажмёт "Получить". | - When the time comes and the Twitch Drop notification appears in the chat, the script will automatically click "Claim". |


<details>
<summary>Установка в Tampermonkey</summary>

Способ 1: Прямая ссылка

[Прямая ссылка на скрипт](https://raw.githubusercontent.com/sx007/Twitch_Drop_Auto_Claim/refs/heads/main/Twitch_Drop_Auto_Claim.user.js)

Способ 2: Импорт через панель управления
1. Нажмите на иконку Tampermonkey в браузере и выберите Панель управления.
2. Перейдите во вкладку Утилиты.
3. В блоке Импорт по URL вставьте ссылку на скрипт 
```
https://raw.githubusercontent.com/sx007/Twitch_Drop_Auto_Claim/refs/heads/main/Twitch_Drop_Auto_Claim.user.js
```
и нажмите Установить.
4. Подтвердите установку на открывшейся странице.
</details>

***

# Список изменений:

__27-12-2026__ (версия 0.2.1)
- Добавлен сбор баллов канала
- 
__20-09-2026__ (версия 0.2.0)
- Полностью переделан скрипт

__13-06-2026__ (версия 0.1.6)
- Небольшие исправления
- Нажатие на "Принять Drops" в чате спустя 3 секунды после появления уведомления

__14-05-2026__ (версия 0.1.5)
- Небольшие исправления

__13-05-2026__ (версия 0.1.4)
- Добавлена поддержка новой кнопки в чате "Получить Drops".

__15-02-2025__ (версия 0.1.3)
- Если открыта страница [Инвентаря Twitch Drops](https://www.twitch.tv/drops/inventory), то нажимается кнопка забрать Drops.
- Каждые 5 минут страница [Инвентаря Twitch Drops](https://www.twitch.tv/drops/inventory) перезагружается.

__06-11-2022__ (версия 0.1.2)
- Небольшие исправления.

__28-02-2022__ (версия 0.1.1)
- Удален из заголовка @date.
- Из console.log удалены разноцветные иконки.

__09-12-2021__ (версия 0.1)
- Создана более или менее стабильная рабочая версия.
