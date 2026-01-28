# Промпты для генерации изображений склада AFFLATUS

**Общие параметры для всех изображений:**
- Стиль: Фотореалистичный (как реальные фото)
- Люди: Работники в синей/голубой униформе
- Цветовая гамма: Синие/голубые акценты (#0b73b6, #3caadf, #6bcef5)
- Тип склада: Классический склад со стеллажами
- Формат: 16:9 (горизонтальный)
- Настроение: Динамичное, активная работа

---

## 1. ПРИЕМКА ГРУЗА НА СКЛАД

```
Professional photo of a warehouse worker in blue uniform receiving cargo at a modern fulfillment center. The worker is checking boxes on a pallet with a tablet/scanner. Background shows tall metal shelving racks filled with cardboard boxes. Industrial lighting, clean concrete floor. Blue and white color scheme. Dynamic composition showing active work. Shot with professional camera, sharp focus, 16:9 aspect ratio. Corporate photography style.
```

**Ключевые элементы:**
- Работник в синей униформе с планшетом/сканером
- Паллеты с коробками
- Высокие стеллажи на фоне
- Зона приемки/разгрузки

---

## 2. ОБРАБОТКА ТОВАРА

```
Professional photo of warehouse workers in blue uniforms sorting and processing items at a fulfillment center workstation. Workers inspecting textile products, scanning barcodes, and organizing items into boxes. Modern metal shelving racks in background filled with packages. Bright industrial LED lighting. Clean organized workspace with sorting bins. Blue accent colors. Dynamic action shot, 16:9 format, corporate photography style.
```

**Ключевые элементы:**
- Рабочая станция сортировки
- Работники проверяют товар
- Сканеры штрих-кодов
- Контейнеры для сортировки

---

## 3. ЗАПАЙКА В РУКАВ / ТЕРМОУСАДКА

```
Professional photo of a warehouse worker in blue uniform operating a shrink wrap machine or heat sealing equipment. Worker carefully packaging products in clear plastic film. Close-up action shot showing hands working with packaging equipment. Modern fulfillment center background with metal shelving. Blue uniform with company branding. Clean industrial setting, bright lighting, 16:9 aspect ratio, sharp focus on packaging process.
```

**Ключевые элементы:**
- Работник у упаковочного оборудования
- Термоусадочная машина или запайщик
- Процесс упаковки в пленку
- Крупный план рук и оборудования

---

## 4. УПАКОВКА В ПУПЫРЧАТУЮ ПЛЕНКУ

```
Professional photo of warehouse worker in blue uniform wrapping products in bubble wrap at a fulfillment center packing station. Hands carefully wrapping fragile items with protective bubble packaging. Roll of bubble wrap visible, packing tape, cardboard boxes nearby. Modern warehouse shelving in background. Clean bright workspace, blue color accents. Dynamic close-up shot, 16:9 format, professional corporate photography.
```

**Ключевые элементы:**
- Работник упаковывает товар
- Пупырчатая пленка (bubble wrap)
- Рабочий стол упаковки
- Защитные материалы

---

## 5. ХРАНЕНИЕ ТОВАРА

```
Professional photo of a large modern warehouse interior with tall metal shelving racks extending into the distance. Racks filled with organized cardboard boxes and packages at various levels. Forklift or worker visible for scale. Bright industrial LED lighting creating clean atmosphere. Blue accent lighting or signage. Perspective shot showing depth and scale of storage facility, 16:9 aspect ratio, corporate photography style.
```

**Ключевые элементы:**
- Высокие стеллажи уходящие вдаль
- Множество коробок на полках
- Масштаб и организованность
- Перспектива/глубина кадра

---

## 6. КУРЬЕР ПАКЕТЫ / ДОСТАВКА

```
Professional photo of warehouse worker in blue uniform preparing courier packages for shipment at fulfillment center. Worker placing items into white courier poly mailer bags, scanning packages, and organizing for dispatch. Conveyor belt or shipping station visible. Stacks of packages ready for delivery. Modern warehouse background with metal shelving. Dynamic action shot, blue color accents, 16:9 format, professional photography.
```

**Ключевые элементы:**
- Работник готовит отправления
- Курьерские пакеты (белые/серые)
- Зона отгрузки
- Готовые к отправке посылки

---

## Технические требования для генерации

| Параметр | Значение |
|----------|----------|
| Разрешение | 1920x1080 или выше |
| Формат | 16:9 (landscape) |
| Стиль | Photorealistic |
| Освещение | Bright industrial LED |
| Качество | High, professional |
| Цвета | Blue (#0b73b6), white, grey |

---

## Негативные промпты (что исключить)

```
Negative prompt: cartoon, illustration, 3d render, anime, painting, drawing, sketch, low quality, blurry, distorted faces, extra limbs, deformed, watermark, text overlay, logo, cluttered, dirty, dark, gloomy, old equipment, damaged boxes
```

---

## Рекомендации по генерации

1. **Для Midjourney:** добавьте `--ar 16:9 --v 6 --style raw`
2. **Для DALL-E 3:** используйте "I NEED to test how the tool works with extremely simple prompts. DO NOT add any detail, just use it AS-IS"
3. **Для Stable Diffusion:** добавьте negative prompt и настройте CFG scale 7-8

---

## Альтернативные промпты (упрощенные)

Если основные промпты не дают нужного результата:

### Универсальный шаблон:
```
Modern warehouse fulfillment center, worker in blue uniform [ACTION], metal shelving racks with boxes, bright industrial lighting, professional corporate photo, 16:9
```

**Подставьте [ACTION]:**
1. receiving cargo on pallet
2. sorting and checking products
3. operating shrink wrap machine
4. wrapping items in bubble wrap
5. (empty - just show warehouse interior)
6. preparing courier packages for shipping
