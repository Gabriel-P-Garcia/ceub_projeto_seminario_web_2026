ALTER TABLE "User" RENAME TO "tbl_001_usuarios";
ALTER TABLE "Session" RENAME TO "tbl_002_sessoes";
ALTER TABLE "Species" RENAME TO "tbl_003_especies";
ALTER TABLE "ForumTopic" RENAME TO "tbl_004_topicos_forum";
ALTER TABLE "ForumPost" RENAME TO "tbl_005_posts_forum";
ALTER TABLE "QuizQuestion" RENAME TO "tbl_006_questoes_quiz";
ALTER TABLE "CurationLog" RENAME TO "tbl_007_logs_curadoria";

DROP INDEX "User_email_key";
CREATE UNIQUE INDEX "tbl_001_usuarios_email_key" ON "tbl_001_usuarios"("email");

DROP INDEX "Session_expiresAt_idx";
CREATE INDEX "tbl_002_sessoes_expiresAt_idx" ON "tbl_002_sessoes"("expiresAt");

DROP INDEX "Session_userId_idx";
CREATE INDEX "tbl_002_sessoes_userId_idx" ON "tbl_002_sessoes"("userId");

DROP INDEX "Species_name_key";
CREATE UNIQUE INDEX "tbl_003_especies_name_key" ON "tbl_003_especies"("name");
