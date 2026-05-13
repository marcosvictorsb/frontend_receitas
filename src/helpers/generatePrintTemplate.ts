type PrintableRecipe = {
  name: string;
  image: string;
  preparation_time_minutes: number;
  servings: number;
  ingredients: string[];
  preparation_method: string[];
};

export const generatePrintTemplate = (recipe: PrintableRecipe) => {
  return `
    <html>
      <head>
        <h1>${recipe.name}</h1>

        <style>
          body {
            margin: 0;
            padding: 24px;
            font-family: Arial, sans-serif;
            color: #222;
            background: #fff;
          }

          .recipe-card {
            max-width: 800px;
            margin: 0 auto;
            border: 1px solid #ddd;
            border-radius: 12px;
            overflow: hidden;
          }

          .hero {
            position: relative;
            height: 220px;
          }

          .hero img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .hero-content {
            position: absolute;
            left: 20px;
            bottom: 20px;
            color: white;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
          }

          .hero-content h1 {
            margin: 0;
            font-size: 32px;
          }

          .meta {
            display: flex;
            gap: 24px;
            padding: 20px;
            border-bottom: 1px solid #e5e5e5;
          }

          .content {
            padding: 24px;
          }

          .section-title {
            font-size: 22px;
            margin: 0 0 12px;
            color: #111;
          }

          .ingredients {
            margin: 0 0 24px;
            padding-left: 20px;
          }

          .ingredients li,
          .steps li {
            margin-bottom: 8px;
          }

          .steps {
            margin: 0;
            padding-left: 20px;
          }

          @media print {
            body {
              padding: 0;
            }

            .recipe-card {
              box-shadow: none;
              border: none;
            }
          }

        </style>
      </head>

      <body>

        <div class="recipe-card">         

          <div class="meta">
            <div>
              <strong>Tempo</strong>
              <p>${recipe.preparation_time_minutes} min</p>
            </div>

            <div>
              <strong>Porções</strong>
              <p>${recipe.servings}</p>
            </div>
          </div>

          <div class="content">

            <div>
              <h2 class="section-title">
                Ingredientes
              </h2>

              <ul class="ingredients">
                ${recipe.ingredients.map((i: string) => `
                  <li>${i}</li>
                `).join('')}
              </ul>
            </div>

            <div>
              <h2 class="section-title">
                Modo de preparo
              </h2>

              <ol class="steps">
                ${recipe.preparation_method.map((step: string) => `
                  <li>${step}</li>
                `).join('')}
              </ol>
            </div>

          </div>

        </div>

      </body>
    </html>
  `
}