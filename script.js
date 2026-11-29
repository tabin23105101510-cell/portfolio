$(function () {
  $("#year").text(new Date().getFullYear());
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    const form = this;
    const message = $("#formMessage");
    const recipient = "tabin23105101510@diu.edu.bd";
    message.removeClass("success error");

    if (!form.checkValidity()) {
      message.addClass("error").text("Please complete every required field.");
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const inquiry = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      topic: formData.get("topic"),
      topicDetail: formData.get("topicDetail"),
      message: formData.get("message").trim(),
      submittedAt: new Date().toISOString(),
    };

    if (inquiry.name.length < 2) {
      message
        .addClass("error")
        .text("Please enter a name with at least 2 characters.");
      $("#name").focus();
      return;
    }

    if (inquiry.message.length < 10) {
      message
        .addClass("error")
        .text("Please enter a message with at least 10 characters.");
      $('[name="message"]').focus();
      return;
    }

    try {
      const inquiries = JSON.parse(
        localStorage.getItem("tabinContactInquiries") || "[]",
      );
      inquiries.push(inquiry);
      localStorage.setItem(
        "tabinContactInquiries",
        JSON.stringify(inquiries.slice(-20)),
      );

      message
        .addClass("success")
        .text("Thanks, " + inquiry.name + "! Opening your email app...");

      const subject = inquiry.topic + " - " + inquiry.topicDetail;
      const body =
        "Name: " + inquiry.name + "\n" +
        "Email: " + inquiry.email + "\n" +
        "Purpose: " + inquiry.topic + "\n" +
        "Topic: " + inquiry.topicDetail + "\n\n" +
        inquiry.message;

      window.location.href =
        "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      form.reset();
    } catch (error) {
      message
        .addClass("error")
        .text("Your browser could not save the inquiry. Please try again.");
    }
  });
});
