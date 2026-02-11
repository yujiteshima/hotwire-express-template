import express from "express";
import { wantsTurboStream } from "../shared/wantsTurboStream.js";

import {
  listComments,
  countComments,
  createComment,
  findComment,
  updateComment,
} from "../features/comments/service.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("features/comments/pages/CommentsPage", {
    comments: listComments(),
    count: countComments(),
    flash: null,
  });
});

// Create comment
router.post("/comments", (req, res) => {
  const body = (req.body.body || "").trim();
  if (!body) {
    if (wantsTurboStream(req)) {
      res.type("text/vnd.turbo-stream.html");
      return res.render("shared/streams/validation_error", {
        message: "本文を入力してください",
      });
    }
    return res.redirect("/");
  }

  const comment = createComment(body);

  if (wantsTurboStream(req)) {
    res.type("text/vnd.turbo-stream.html");
    return res.render("features/comments/streams/comment_created", {
      comment,
      count: countComments(),
      flash: "投稿しました",
    });
  }

  res.redirect("/");
});

// Open edit modal (Turbo Stream)
router.get("/comments/:id/edit", (req, res) => {
  const id = Number(req.params.id);
  const comment = findComment(id);
  if (!comment) return res.status(404).send("Not found");

  if (wantsTurboStream(req)) {
    res.type("text/vnd.turbo-stream.html");
    return res.render("features/comments/streams/open_edit_modal", {
      title: "Edit comment",
      src: `/comments/${id}/edit_frame`,
    });
  }

  res.redirect("/");
});

// Modal content for edit (Frame)
router.get("/comments/:id/edit_frame", (req, res) => {
  const id = Number(req.params.id);
  const comment = findComment(id);
  if (!comment) return res.status(404).send("Not found");

  // This view contains a <turbo-frame id="modal_content"> root.
  res.render("features/comments/components/EditFormFrame", { comment });
});

// Update comment
router.post("/comments/:id", (req, res) => {
  const id = Number(req.params.id);
  const body = (req.body.body || "").trim();
  const updated = updateComment(id, body);

  if (!updated) return res.status(404).send("Not found");

  if (wantsTurboStream(req)) {
    res.type("text/vnd.turbo-stream.html");
    return res.render("features/comments/streams/comment_updated", {
      comment: updated,
      flash: "更新しました",
    });
  }

  res.redirect("/");
});

export default router;
