// Find all coding playgrounds on the page

document.querySelectorAll(".coding-playground")
  .forEach(function(playground) {

    // Find the individual components

    const htmlEditor =
      playground.querySelector(".html-editor");

    const cssEditor =
      playground.querySelector(".css-editor");

    const preview =
      playground.querySelector(".live-preview");

    const resetButton =
      playground.querySelector(".reset-code");


    // Save the original code

    const originalHTML = htmlEditor.value;
    const originalCSS = cssEditor.value;


    // Update the preview

    function updatePreview() {

      const html = htmlEditor.value;
      const css = cssEditor.value;

      preview.srcdoc = `
        <!DOCTYPE html>
        <html>
          <head>
            <style>${css}</style>
          </head>
          <body>
            ${html}
          </body>
        </html>
      `;

    }


    // Update whenever the user types

    htmlEditor.addEventListener(
      "input", updatePreview
    );

    cssEditor.addEventListener(
      "input", updatePreview
    );


    // Restore the original code

    resetButton.addEventListener(
      "click", function() {

        htmlEditor.value = originalHTML;
        cssEditor.value = originalCSS;

        updatePreview();

      }
    );


    // Display the initial preview

    updatePreview();

  });