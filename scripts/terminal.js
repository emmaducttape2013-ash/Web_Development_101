// =================================
// PowerShell practice terminal
// =================================

document.querySelectorAll(".terminal-simulator")
  .forEach(function(terminal) {

    // Find the HTML elements

    const output = terminal.querySelector(".terminal-output");
    const input = terminal.querySelector(".terminal-input");
    const prompt = terminal.querySelector(".terminal-prompt");
    const form = terminal.querySelector(".terminal-form");
    const reset = terminal.querySelector(".terminal-reset");
    const files = terminal.querySelector(".terminal-files");


    // Define our imaginary file system

    const fileSystem = {
      "Website_Course": [
        "practice",
        "projects",
        "resources"
      ],

      "Website_Course/practice": [
        "lesson-00-04"
      ],

      "Website_Course/practice/lesson-00-04": [
        "my-first-file.txt"
      ],

      "Website_Course/projects": [],

      "Website_Course/resources": []
    };


    // Define our starting location

    const basePath = "C:\\Users\\Student\\Documents\\";

    let currentDirectory = "Website_Course";


    // Convert our internal paths to Windows paths

    function windowsPath() {

      return basePath +
        currentDirectory.replaceAll("/", "\\");

    }


    // Display a line of terminal output

    function printLine(text, type = "") {

      const line = document.createElement("div");

      line.className = "terminal-line";

      if (type) {
        line.classList.add(`terminal-${type}`);
      }

      line.textContent = text;

      output.appendChild(line);

      output.scrollTop = output.scrollHeight;

    }


    // Update the command prompt

    function updatePrompt() {

      prompt.textContent = `PS ${windowsPath()}>`;

    }


    // Display the simulated file system

    function updateFileTree() {

      files.replaceChildren();

      const heading = document.createElement("div");

      heading.textContent = "SIMULATED FILE SYSTEM";

      files.appendChild(heading);


      function renderFolder(path, depth = 0) {

        const row = document.createElement("div");

        row.className = "terminal-folder";

        row.style.paddingLeft = `${depth * 18 + 8}px`;

        row.textContent = "📁 " + path.split("/").pop();

        if (path === currentDirectory) {

          row.classList.add("current-folder");

          row.textContent += " ← Current folder";

        }

        files.appendChild(row);


        // Display everything inside this folder

        fileSystem[path].forEach(function(name) {

          const childPath = `${path}/${name}`;

          if (Object.hasOwn(fileSystem, childPath)) {

            renderFolder(childPath, depth + 1);

          } else {

            const file = document.createElement("div");

            file.style.paddingLeft =
              `${(depth + 1) * 18 + 8}px`;

            file.textContent = "📄 " + name;

            files.appendChild(file);

          }

        });

      }

      renderFolder("Website_Course");

    }


    // Change the current directory

    function changeDirectory(target) {

      // Remove surrounding quotation marks

      target = target.trim()
        .replace(/^["']|["']$/g, "");


      // Convert Windows separators to internal separators

      target = target.replaceAll("\\", "/");

      const parts = currentDirectory.split("/");


      // Process each part of the requested path

      for (const part of target.split("/")) {

        if (part === "" || part === ".") {
          continue;
        }

        if (part === "..") {

          if (parts.length > 1) {

            parts.pop();

          } else {

            printLine(
              "You are already at the top of the practice workspace.",
              "error"
            );

            return;

          }

        } else {

          const candidate =
            `${parts.join("/")}/${part}`;

          // PowerShell paths are normally case-insensitive

          const match = Object.keys(fileSystem).find(
            path => path.toLowerCase() ===
              candidate.toLowerCase()
          );

          if (!match) {

            printLine(
              `Cannot find folder: ${part}`,
              "error"
            );

            return;

          }

          parts.push(match.split("/").pop());

        }

      }


      // Save the new working directory

      currentDirectory = parts.join("/");

      updatePrompt();

      updateFileTree();

    }


    // Interpret a simulated command

    function runCommand(command) {

      command = command.trim();

      if (!command) {
        return;
      }

      printLine(
        `PS ${windowsPath()}> ${command}`,
        "command"
      );

      const lower = command.toLowerCase();


      // Clear the terminal

      if (lower === "clear" || lower === "cls") {

        output.replaceChildren();

      }


      // Display the working directory

      else if (
        lower === "get-location" ||
        lower === "pwd"
      ) {

        printLine(windowsPath());

      }


      // List files and folders

      else if (
        lower === "get-childitem" ||
        lower === "ls" ||
        lower === "dir"
      ) {

        const contents = fileSystem[currentDirectory];

        if (contents.length === 0) {

          printLine("This folder is empty.");

        } else {

          contents.forEach(function(name) {

            const path = `${currentDirectory}/${name}`;

            const type = Object.hasOwn(fileSystem, path)
              ? "[Folder]"
              : "[File]";

            printLine(`${type}  ${name}`);

          });

        }

      }


      // Navigate to another directory

      else if (lower.startsWith("cd ")) {

        changeDirectory(command.slice(3));

      }


      // Display the simulated Quarto version

      else if (lower === "quarto --version") {

        printLine("1.8.0 (simulated)");

      }


      // Display available commands

      else if (lower === "help") {

        printLine(
          "Available commands:\n" +
          "  Get-Location (pwd)\n" +
          "  Get-ChildItem (ls)\n" +
          "  cd folder-name\n" +
          "  cd ..\n" +
          "  clear\n" +
          "  quarto --version\n" +
          "  help"
        );

      }


      // Handle unsupported commands

      else {

        printLine(
          "This command is not available in the practice terminal.\n" +
          "Type help to see the supported commands.",
          "error"
        );

      }

    }


    // Run a command when the form is submitted

    form.addEventListener("submit", function(event) {

      event.preventDefault();

      runCommand(input.value);

      input.value = "";

      input.focus();

    });


    // Fill the input using shortcut buttons

    terminal.querySelectorAll("[data-command]")
      .forEach(function(button) {

        button.addEventListener("click", function() {

          input.value = button.dataset.command;

          input.focus();

        });

      });


    // Reset the simulated terminal

    function resetTerminal() {

      currentDirectory = "Website_Course";

      output.replaceChildren();

      input.value = "";

      updatePrompt();

      updateFileTree();

      printLine(
        "Welcome to your practice terminal!",
        "info"
      );

      printLine(
        "Type help to see available commands.",
        "info"
      );

    }

    reset.addEventListener("click", resetTerminal);


    // Initialize the simulator

    resetTerminal();

  });