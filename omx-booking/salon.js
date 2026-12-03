// ─────────────────────────────────────────────────────────────
// OMEGA MX Booking · sales demo with a fictional salon. Everything about it lives in this one file.
// The page, the reception calendar and the database seed all read it.
// All data here is fictional: services, prices, specialists, hours and address.
// To make a client copy, replace this file and seed a new calendar.
// ─────────────────────────────────────────────────────────────
window.SALON = {
  sample: true,                         // shows the demo ribbon
  sampleTag: 'DEMO',
  ribbon: { ar: 'نموذج من OMEGA MX · صالون وهمي للعرض · جربي الحجز، كل الحجوزات تجريبية',
            en: 'OMEGA MX demo · fictional salon · try booking, all bookings are test bookings' },
  calendar: 'omx-demo',                 // isolated demo calendar
  refPrefix: 'OM',
  tz: 'Asia/Kuwait',
  slotStep: 30, minNotice: 30, maxDays: 21,

  name: { ar: 'OMEGA MX Booking', en: 'OMEGA MX Booking' },
  tagline: { ar: 'نموذج حجز · صالون وهمي', en: 'Booking demo · fictional salon' },
  area: { ar: 'الكويت', en: 'Kuwait' },
  address: { ar: 'عنوان تجريبي، الكويت (صالون وهمي)', en: 'Sample address, Kuwait (fictional salon)' },
  map: '',                                             // no map link for the demo
  rating: null,                                        // no reviews shown for a fictional salon
  instagram: '', tiktok: '', email: '', licence: '',
  whatsapp: '',                                        // empty = WhatsApp asks whom to send to
  logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAYAAACohjseAAATuklEQVR42r1aeZBlVXn/vnPO3e997/XrbpiVGcZiFFCEMCJSiTCUO4obM5G4QVTcyihUgpKqME0lRaVMBayKWmUScatUqG6NlQJBQe0JGY2RGaiSGUcGEBmmu6fXt939nnO+/PHua970vJ5Vc6tu1av7zr3n+863/b4F4SwuImIAgIioXnrWHk3T/DIs9BWa9CVE9DIAGAGEOmkQAACIVACyRSBqMs6fI4KnGOO/lCCf9P1zj/Z9nwMAIaI+UxrxDBlDAGA9xqJofp0g9jYAervW+krO2bmGbQEQgZYKlOreALS8reAcWHkDQ5BZDlKpeWD4S87Yg5LwIdetH+47SDgTRsXpvjA5OSkQUQKAysLZVyMTn9Fa32B6XhVIQZEkkOc55Xmuu+dHWEoZ+48oUwoAgACRgAgAgJmGMWo4znWA4jodhWEeLX6vAP0VRHy8t/f27dvlH0SCpdQQEfXS0nPnuVZlDAE/YLqukYUhFEWhSh7YscwAEBH1iW9571XWaQAgzrmwgwCyKCJAvD+L0rHqORsO9dNxKnSzU1k0Pj7OEZEQUSed+U97du0Jy/VvlkVhRM2mlFISY4wjIi+JJiJSRCSJiAxDoG3bzPNc5rkus22bGUIgdS9ZriXsXhwRhVKKwkZDyaIAy3VvtH13b9yevWNsbAwRUZf2efYSJCKOiOrIkV8Pj9ZG/8X0gndnYRuklBIRxbFrgYhIM4bc9T0AboBMYsjzvEVASwjYASIkhAAA6pZpVYTjAmgJSRiBUkoh4nEaoLVWQghuBzXI43B31GrdVF+35QWiSYF4YpXFk9nb9u3b5eLMs68MqvXvGo7z8qjZkADABxChGWPMrVYh7XQIkT0GCA8qpfZoRr/1/TUNRCwAAGj/fjMcGRmyArFZaXUFAr6NALbbfmAl7RZorRUi8pXqS0TKr9VEkWUzaRK+r1I/7zEi6vmE02Owdzqto8+/zq5WHjS4qEdhKBljxzkmrbXyg4BnWSYZwjeJxFctf+jJ03EGaTr/cpTwSQL8uOXYdthqKcYYH7SXbdscGMvTKPpgMLxh/ERMstXVcrtszr+wzalWH2KA9SgM1UrmqKuTyh+q8zzP9yhZvM70Rj9m+UNPEhESkRgfH+flb+x3WESE3f8mBREx2x592vJHP4dUvCZPk0f9oTonIl06npcIZoynaaplURi2593fXnjxvYgoiSbFKUmQiBgi6qQxs5mZxi845+cmcXzcaRIRMca0EwQ8jeN7H3ho8q927typuhtdo083ZpWxjvUkkYZzu0zLHkvjWGulEBlb6XE1FwK4ECpNwjdW6uf9V89frMpgL4BPT09bQ4HxM8d1Lg3b7cHMca4c1xVxFN3mVdfc2yVwAhF3qt8DOgJE1GFr5mbHdu7Ls0wppQY5H23ZNiOiBZVllztD615cGUJWqihDRFVx8EtOULs0bLflIDtAROUEgQg7nb/sMrfX6EKqs2OuD60QERl+de03kjj6qOW6nHF+3LcZYyxLU2U6zohG9u0+oeFAuwMACJdmrtOyQ1FzpoiaM7Ty7ixNSaKEoqXpr3Xf22ucKeQ7BWkaAADtpSO7iBIKl6bkIJrCpamCKKNOY/q2fl6WVbSHDgDAjtuzB0zL2pQlCSEiW6kSjuexPE33O5WFywEuVgCgEZH+QAxiGZJk2Jye9ILKNVG7PTCECCEIEBPN+EWOM7SsqgwAYPfu3RwRdbQ0/Rm3UtucxbFayVypEqA1kVTqk4ivzEuV+oMw1/dtTUQoQX4sS9KYlwhoJeaTUmrL8z2dxHeX7yEAwLL7brVeHDLBfJoLPiylpJX2SUTSq9VEp9G4v1JffyNNTgo8TeB7FpIUiChbC0f+vjI88vmouXQciirVUTMhAEldagVrniIa56xUATLQ/JBTrY0URaEGxUdE5FkcS8tgf0dEODE/T/D/dY2NaSJCZvF7kk6zJQzBV0oRuqLWluczWejPdp/sAAYAimhSkJK3qDylQcwRkXKDAIss+7EVrD0wMTHBdu48e495yqp6110aAFgQrJ1TUt1veQECwKD9eR6FgBxvaE9NjSCiEohI8dL0VY7vX5hEoR5ke6UIgTN2X59Dgn50cjq2eLL3+v8v1yw/TzrT35FZ+nEcrGWY57nyh4arkW68EwC+zkrv8V5mmL1cbOVmZBoGj5qtRg75j0uCVI+43r0Sjq3GWJkVLb+3CpKiFWuo562dYN3jaRz/znJsRkR6AJMAoAiR3g0AwIiIa9LXUpHiKthUG44DyPB/arVNjV5uSEQ4Ozvrz8/PB0QLlX5GV2PupTULFZqfD4jmg8nJlzBkDybuHx83ieaDqam9LhFVaaH7/dLZ5Izxn3LLgUECAQAm4wSJ8LWt1pFhlnUWLkDEC7I0g1XUk4AJQMCfAQDu2HERBwBozR4+37P0064hD8mMPxO35ibGx8d5v2d+ifBdrJd+JZ25cZnxZyJR/AYK49krL33FH3fXHLIQUTdnnrvi5de/8UDaVgeHa5ufy6PFJ0KWbO5+8wADACCkPV2h4qDQglmek2kZI1yy1wip5JWu51pxFK1mf4xkBhrU3q6qXNwtoAjDMoVYh4yBzHNwKvUbrnvz1d9CxA8QESciXZ46AwDat2+fuHLbxRO2X31nFrZACAFgmACYmaXksub8C5c7nv8wQ6wLwwDkHKIovL5a3/ir7nculmVse6qIYwAgvgqI0oZl8TzNr2AAdDny7sEMsj/GGIvDSHLgz3af7iYAANPQupBS5XlOSikdNedzt1J7f9ya/ecS0TMaH+cwNgYTExPsogs2jtt+9Z1RczGTUmkplYSi0FoXNiLqxtzzlzme/yMgqudZVhBiEYWd66r1DQ+UWYLu0ShRP59nedMwDBwULroRkYAxvJQhwoWg9MDUCRHJMAQQwIJdpdnu02tohc0gIjIhhBk1F3OnUvtY3Dr6FURUsOMAwdgYvP3Nr7/fqdTeFTUXM9d1LERgRBrAsBkxTJtHX9jiBbUfIcCwVqoQpsnTKLqxOrzxodLuVM+TAwBUKuuXEPGoYYiBggEg1EoCAZzPAGCNVmr55ZUJLecCGMIi4toIAGBiYuIY342IQARSKdVwXdeMmouZU6l/KmrO/OP09C120p4ddypDN0TNxdQLAitJ0n1EpB3PF3kStUhRzQn8Rxljo1JKaViWkUbRjZWRjd/bu3ev0Z+pY1epEBEJEBaQ81UYBJRSARCtZUAwIpUCGOj9kLrqi82eJ9yxYwcBAOQvAXAyTYMRwgfTNJ30anUrbi7mpmHcVvPYk45jvzdqLmZebdhOo+g/5hrpHwPAlwGNVhp2xkzbvss0zS1ZEheGaWISRR8IhjeM792719i2bVuxkqKJiQlWopYIVg3ZiFprAASfAaLdDSc40IF2JUv5ygTZ7JOyEJyBZlNOhd6RReHjbq1qpllW2La1NYrizKsNW2m7Of7Ajx7buXnz5sIfWvfZTmP2zx3fv8U0zVdEYSdzKxUj7XQ+G9TX/9uhQ4esQcwBAOzYsaOXyBaDtO4Y2gEZO1lwBgCgAdEmPxbJA2PgIq6NkvkX35RF0c/8oSEjSdLEqw1baaf570713Pdt2bKFIaJqzr7wMi+o3m2Y5oVhpyMBUORJQobj/tnRo8+du3Xr1qwMOSepCNIJ/yYCEIiYILJKF5zgQG8ECHb/sQAAmEQkgVHJIxBoVdpHc/7gwbfCRnjAq629Ou3MfsuprLmJiAxELBozz292PO8nhiE2RWEobdsWAAB5nku3WruqSvqBhYVDbxgZ2druBf4BogEANIBOlm6RYkSwyDkHGIglCUkrAMDasnFPTHRPAS2EblNBEnURRRn3jNELL+zMLc2+J4uWbncqa24q+xnF0tRz57mV4CfCFJuSOM69oCKyNPtwXhS3udW6iFvN1Pa813hW7eH5gweDsoLNBjFIQAFovVp1gjjnQIAtAUhHOecXAdEgT4pSKkCkOiws+ADQgdIGAArmeV5XjQwTinYLSyegy8NYAoB/KGOYXFh4cYPvuo8KIbYkcZy7vm/GndYn/Pq6bwMARI2ZIbc29DdRcyn1akNXwQZ64PDhn78VEZOeJHuHTEQ8as6M6m7HCgcVBwXnmOfZjACCXwNn167ibkFKCUAwkhr6XADo9NZZHfpdqJM3ISjkQkCmooOlE9B9mNRAxHz+hYPrAsd9xDCMrXEUZ24QWHGn/Qmvtu5rZd2FEPHOqDEtvNrwHXFrKXZ9/+pRuGB8fHz8XYio+n1FpzNTZwDnSFmsVrwmFBwA8JAAhvtOEOhREynP93kUhxcAwLPLpYD162MAeHSVMgMATDDEnXln5tlzjKD6iGmZF8ZhlLnVihU2Gn8R1Nd/jbpxruhmGZMCcd1fx80Zx62e+zmQIdj+yNvf8Zar97Snp68HgMXdu3czAJA6k5tt163keU4rS4nH0MLocaGR/jdJkoxzbmmtj0ewRATCBAS8EgAe7v9/RYdnufhENM4Rd6r21NSIUbEetSzr4jiMMjfwrbjV+kxQX//lEqEUfbarSlW8NWnNPcUNHMlarcLxg0DZ2TpEnKf9+wUAgBDmpYbrQZ7nalCPExF5GidaFvoXIgjWHopbM8/YjvvKOIoHnQiCKoCI/qTHSH99dJV8TrWO/HrYrFk/tGz7kqjdybxa1QqbjVuDoWXm5ADJ95DKfQNFcvHF5X70+tVCBBGR7diYJOmRSsZ+xRBREcJuNGxaLb/KkgQQ2BVhOLsGEfWuXbvYCXI+PT8/H1i10R+YpnF53OmkXq1mRY3GHcHQ+i+thF+DVLzsV/TfvURZHT582AGga1SaAAyCMoiKWw4xhntKMwJIGjPX6qJDYWNaDS72TkuimJLW7M29KtfgbH0XixePbEw6c78hIqK8SUQ5xY2Z21d77zTKHJyIMGxOvVkVbeqsQmvYmJakY4oa0zf0Mnq0a2v2xGHnOdtxcLUyAEkJUslbVqppX+kLEe/SCsWQYdn3hI0X358reXPcWLzeHVr7xVJ15VnXSTV8hHEBCDi4vGKaPG615hNlPtKriwpElHFz5g6nOnT3ajVHINKW67I8y692K+c8NqiTc6KGytmMgvSS5rQ1twU4OwBambqbBuLxtdu6iBpLX/Lr624lIsHGoFtzVBy+nrSbLSEG1xwJgBgXoIti14mI2bVrFyMiQZPLdsTPhrm+phBJXdxh+76ltD4OVxIAccZYGrYLxdVXlz17fx8+aszc5daG7owaixIHdHKBSLmVCo/brfd4Q+u/fyo98t9DVbtLW3P6csOyfyHzjBEd30HqSm9IhI3Frwf1DR/tvXdM82Vx8RnfNSoHhGGsz7PsuOYLEWnTslArdcSSxiVQq7XPdEDndAaOAACT9uwvLce5LImiwc0XwyAAClXKLnKHh6ePab70mhUjI1vbiuRthuPgIEeCiCxLU235/sYI02+UjJ1SynVm1z7Rld7MvU6lelkchscx19Msy6uwopBj3sjIVKnSepCRckRUnaWpcX9oeEfYWBw4dNBTh7jV+KJXW/f50v2r31enqXtg+wTitqLTmL7Vr9XuiVstOQi1aK2VX63yuNP5b7e65pouT6gRu0iAHd+/ICbRvSUJ28+6vi9016BXSlLEraZ0q7Xbo9bM3yKi7KH8s2WuV1tF3FZEjanP+UFwT9LpyEHf1lpr07JYlqYNRvChHhrqMXfCIYTO0ouXWI63h7QO8izTjLGV9gjImHQrVZGF4TfnGs986rzzrkrOdEJwxRACJp25u23X/UIShkprPag/T1wIEoaBcdR5S21k0yODQtegBoYmIh7UN/4qbnXeg4xnpmUxIlLH9QCIRNRsKMv3b1ozsvXncXvu9YioerlbL0ycyhgJImpElOHS7KvTaGHS9oMvxJ2O0lrzATNtmgtBtuOwJIw+XDInBsVlPFnTsbnwwhtcr/J9juDHcbzqIJDne7woJCDAdwDon0xv9PHTGgRqL1wEDD4NCB+xLMsaNN3R28swTc6FgCxObvLr6751okEgPJXOanPh8BWO53/XtO2NYaMpEY8f5SJNGhCYV6tBFkVARHuI4IcAsIc4PuO6jUXErRkAwP79+81Nm4ZrFjM2a61fBwBv1UTXOkHFWG2Uq2RO+kEgCik7adj5YGV003+e8SjXMuFlq3rh8NPrg5HhfzUd/y2rDeP1mqWIyF3PAxAGUJZCnCYRAi4QQYRIRAAeAg4ZhlE1XO+kw3jlN5lbrWORhE9kaXRTUD/vqZMxd8rzov3Gm3bmbmWc32k4bi1uNYGIBg7nEYEqi1JMCMGEENDzU1prUEpCUcherxFXzpn2zY6iV6mwPM0UAN0zPde58/zzz09PFQuzU0TxqsSYaAfn3Kuy/I+KJL5PGEbh1YaEYRioNane3GevIYyIAhGZlJLSNNVxHOs4jnWaprooZG8+VPTmTHsThUQkGWPoVavc6QL8h2WSX2V5I7eXzLFTBfp4JiPNvbHirLN0CXC6hbT+U8vzRwAIZHekGfq87jJu7PYxaGUJsPeAmaaJhmMDoIAs6qTI2A+00l91gtGf9pVITmsu54wg1q5du1g5easAANrt6VGLmW8DoHdorV8LCBtsxy09Q28oXQNpDYAIiAiMMeCcAXIBgNAdSpdqjnG2DwF+aDDxIDq1357tUDqe/eDcbtafUVCjUSus4lVaweWa6FUAsIW0XgNENUB0CYiQIEVkLWK4CATPc8QDnPEnUiqeDII1syuLWqeqjoOu/wOBNqJKmV/jBwAAAABJRU5ErkJggg==',
  colors: { ground: '#F5F0E7', paper: '#FFFFFF', ink: '#10100F', soft: '#766F65',
            line: '#E4DCCF', accent: '#766F65', deep: '#10100F', gold: '#C9B48F', logobg: '#10100F',
            hero1: '#EFE7DA', hero2: '#E2D5C0' },

  // 0 = Sunday … 6 = Saturday. Fictional: Mon–Sat 10am–8pm, Sunday closed.
  hours: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'],
           4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] },

  categories: [
    { id: 'hair',   ar: 'الشعر',   en: 'Hair' },
    { id: 'nails',  ar: 'الأظافر', en: 'Nails' },
    { id: 'skin',   ar: 'البشرة',  en: 'Skin' },
    { id: 'makeup', ar: 'المكياج', en: 'Make-up' }
  ],

  services: [
    { id: 'cut',    cat: 'hair',   min: 60, price: 12, ar: 'قص وسشوار',     en: 'Cut and blow-dry',  by: ['sara', 'haya'] },
    { id: 'roots',  cat: 'hair',   min: 90, price: 18, ar: 'صبغة جذور',     en: 'Root colour',       by: ['sara', 'haya'] },
    { id: 'blow',   cat: 'hair',   min: 45, price: 7,  ar: 'سشوار',         en: 'Blow-dry',          by: ['sara', 'haya', 'noor'] },
    { id: 'gel',    cat: 'nails',  min: 60, price: 10, ar: 'مناكير جل',     en: 'Gel manicure',      by: ['noor', 'maha'] },
    { id: 'pedi',   cat: 'nails',  min: 50, price: 9,  ar: 'باديكير',       en: 'Pedicure',          by: ['noor', 'maha'] },
    { id: 'facial', cat: 'skin',   min: 60, price: 18, ar: 'تنظيف بشرة',    en: 'Facial',            by: ['maha'] },
    { id: 'event',  cat: 'makeup', min: 90, price: 45, ar: 'مكياج مناسبات', en: 'Occasion make-up',  by: ['maha'] }
  ],

  specialists: [
    { id: 'sara', ar: 'سارة', en: 'Sara', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'haya', ar: 'هيا',  en: 'Haya', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } },
    { id: 'noor', ar: 'نور',  en: 'Noor', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'maha', ar: 'مها',  en: 'Maha', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } }
  ],

  // Daily breaks. specialist null = everyone.
  breaks: [
    { specialist: 'noor', days: [1, 2, 3, 4, 5, 6], from: '15:00', to: '16:00' }
  ],

  // Online backend (Supabase). Filled in at deploy time.
  backend: { url: 'https://ygyfbzubdizipvhujdkz.supabase.co', anonKey: 'sb_publishable_HY-2DoVvU082cBACXLCRgQ_VJT1cEQ2' }
};
