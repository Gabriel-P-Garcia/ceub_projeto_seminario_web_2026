ALTER TABLE "User" RENAME TO "tbl_001_usuarios";
ALTER TABLE "Session" RENAME TO "tbl_002_sessoes";
ALTER TABLE "Species" RENAME TO "tbl_003_especies";
ALTER TABLE "ForumTopic" RENAME TO "tbl_004_topicos_forum";
ALTER TABLE "ForumPost" RENAME TO "tbl_005_posts_forum";
ALTER TABLE "QuizQuestion" RENAME TO "tbl_006_questoes_quiz";
ALTER TABLE "CurationLog" RENAME TO "tbl_007_logs_curadoria";

ALTER TABLE "tbl_001_usuarios" RENAME CONSTRAINT "User_pkey" TO "tbl_001_usuarios_pkey";
ALTER TABLE "tbl_002_sessoes" RENAME CONSTRAINT "Session_pkey" TO "tbl_002_sessoes_pkey";
ALTER TABLE "tbl_003_especies" RENAME CONSTRAINT "Species_pkey" TO "tbl_003_especies_pkey";
ALTER TABLE "tbl_004_topicos_forum" RENAME CONSTRAINT "ForumTopic_pkey" TO "tbl_004_topicos_forum_pkey";
ALTER TABLE "tbl_005_posts_forum" RENAME CONSTRAINT "ForumPost_pkey" TO "tbl_005_posts_forum_pkey";
ALTER TABLE "tbl_006_questoes_quiz" RENAME CONSTRAINT "QuizQuestion_pkey" TO "tbl_006_questoes_quiz_pkey";
ALTER TABLE "tbl_007_logs_curadoria" RENAME CONSTRAINT "CurationLog_pkey" TO "tbl_007_logs_curadoria_pkey";

ALTER TABLE "tbl_005_posts_forum" RENAME CONSTRAINT "ForumPost_topicId_fkey" TO "tbl_005_posts_forum_topicId_fkey";
ALTER TABLE "tbl_002_sessoes" RENAME CONSTRAINT "Session_userId_fkey" TO "tbl_002_sessoes_userId_fkey";

DROP INDEX "User_email_key";
CREATE UNIQUE INDEX "tbl_001_usuarios_email_key" ON "tbl_001_usuarios"("email");

DROP INDEX "Session_expiresAt_idx";
CREATE INDEX "tbl_002_sessoes_expiresAt_idx" ON "tbl_002_sessoes"("expiresAt");

DROP INDEX "Session_userId_idx";
CREATE INDEX "tbl_002_sessoes_userId_idx" ON "tbl_002_sessoes"("userId");

DROP INDEX "Species_name_key";
CREATE UNIQUE INDEX "tbl_003_especies_name_key" ON "tbl_003_especies"("name");
