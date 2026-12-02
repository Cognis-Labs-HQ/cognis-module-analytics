# 技術情報

Analyticsは管理者向けのアカウント統計とモジュール固有の活動記録を扱います。アカウント情報は認証機能から取得し、独自のイベントはモジュールのDBに保存します。

## インターフェース

Analytics モジュールは、外部の分析サービスへテレメトリを送信することなく、アカウント状態、利用状況、登録、およびモジュール所有イベントに関するプライバシー重視の情報を Cognis 管理者へ提供します。アカウントデータは公開された `auth:accountStore` Capability 経由で読み取り、モジュール自身のアクティビティログ API に送信されたイベントだけを保存します。

### 管理インターフェース

管理セクションは `admin` ロールに制限され、次を表示します。

- アカウント総数、有効、最近のアクティブ、新規登録、休眠の各件数
- アクティベーション率とアカウントロール別件数
- 選択期間の日次登録系列
- モジュールイベント総数、null でない一意のアクター、イベントタイプ別件数
- 新しい順に並べた最近のモジュールイベント

UI 文字列はモジュール所有のドイツ語、英語、インドネシア語、日本語 XML リソースから取得します。タイムスタンプは、提供されている場合はホストのフォーマッターへ委譲し、それ以外はブラウザーの `Intl.DateTimeFormat` を使用します。

### HTTP API

すべてのルートには `admin` ロールが必要です。

- `GET /api/v1/modules/analytics/metrics?days=<n>`: 日数の既定値は30で、1〜365の整数のみ指定できます。不正な値は自動補正せず400を返します。
- `GET /api/v1/modules/analytics/series?days=<n>` は期間内の UTC 日付ごとに `{ date, count }` を返し、同じ `days` 規則を使用します。
- `GET /api/v1/modules/analytics/type-summary?days=<n>` は `{ total, uniqueActors, byType }` を返します。`/api/v1/modules/analytics/event-summary` は同等の互換ルートです。ブラウザー UI は、`event` を含む URL を遮断するプライバシーフィルターを避けるため `type-summary` を使用します。
- `GET /api/v1/modules/analytics/activity-log?limit=<n>`: limitを省略すると一致するすべてのイベントを返します。指定する場合は正の安全な整数とし、その値を正確に適用します。不正な値は400を返します。
- `POST /api/v1/modules/analytics/activity-log` は `{ eventType, meta }` を受け取ります。UTF-8 JSON 本文は 16 KiB まで、`eventType` はトリム後 64 文字までで、`meta` は配列ではないオブジェクトの場合だけ保存されます。

### インストール済みコマンドの構文

```text
cognisctl modules:analytics:metrics
cognisctl modules:analytics:series [days]
cognisctl modules:analytics:activityLog [limit]
cognisctl modules:analytics:eventSummary [days]
cognisctl modules:analytics:activityLog:record <event-type> [meta-json]
```

`POST /api/v1/modules/analytics/activity` は認証済みユーザー用の独立した収集ルートです。8 KiB以内の `{eventId, eventType, occurredAt, meta}` を受け付けます。`eventId` はUUIDv4、`eventType` は64文字以下の小文字識別子です。時刻は過去7日から未来5分までです。メタデータは `component`、`action`、`result`、`count`、`durationMs` のスカラーだけで、文字列の長さを制限し、数値は有限である必要があります。サーバーは検証済みIDからアカウントのダイジェストを取得します。同じ再送はイベントを保持し、同じIDの異なる内容は `409` となります。

上記の報告・管理者ログは `admin`、収集は通常の `user` を要求します。管理者が作るログはactorがnull、ユーザー収集はアカウントのダイジェストを保存します。どちらもクライアント指定のアカウントIDを受け入れません。

## 設定

Analytics はモジュール設定フォームを宣言しません。集計期間や明示的な一覧件数は要求への入力であり、永続設定ではありません。アカウント集計は `auth:accountStore`、モジュールのイベントは `db:executor` を使います。

## 動作

レポート領域は、狭い内容幅に対応するため、ホストの Composer が提供する `data-composer-layout="compact"` フックを使います。コンパクト表示ではイベントの棒を名前と件数の下に置き、集計とフィルターは折り返します。イベント表は列の比率を固定し、コンパクト表示では日時を折り返します。これらの規則はモジュール所有のレポートに適用し、ホストのテーマと文字サイズ設定に従います。

### インストールとライフサイクル

Cognis Module Marketplace からインストールするか、完全なリポジトリを設定済みの外部モジュールディレクトリへ配置します。マニフェストは、有効なモジュールの唯一のエントリーポイントとして `bootstrap.js` を宣言します。Cognis はすべてのランタイムソースを検証してから読み込み、`bootstrapModule(ctx)` がスコープ付きホストコンテキストを通じて管理セクションと API ルートを登録します。ランタイムの API URL はすべて `/api/v1/modules/analytics` 内に収まり、画面のフォントサイズにはユーザー設定に追従する相対単位を使用するため、有効化時と更新時のホスト境界契約を満たします。Analyticsには有効化前の設定がないため、無効なモジュールは実行時APIや画面を公開せず、有効化用のbootstrapも実行しません。モジュールにはホストの `db:executor` と `auth:accountStore` Capability が必要です。モジュール所有のイベントスキーマは起動時に確保され、初期化失敗は安全なコンポーネントおよび操作メタデータとともに記録されます。

配布時は `manifest.json`、`package.json`、`package-lock.json`、`routes.json`、`bootstrap.js`、API、CLI、UI、データベースマイグレーション、言語リソース、文書、アセット、マニフェストハッシュを一緒に保持してください。モジュール UUID は恒久的です。

Marketplace のアートワークには、`manifest.json` の `assets.icon` と `assets.banner` で宣言されたファイルを使用します。どちらのファイルも検証済みパッケージ一覧に含まれます。 バナーのロゴ、タイトル、グラフ全体を中央の安全領域に収め、Cognis の高さ制限に対応します。正方形 PNG アイコンはバナーのグラフの切り抜きです。

### 応答と障害

読み取り成功時は `data` プロパティを含む HTTP `200` を返します。イベントストレージが利用できない場合、イベント概要とアクティビティログは安全な空結果を返し、メトリクスと系列は `503` を返します。不正な JSON またはイベントタイプの欠落は `400`、過大な本文は `413`、ストレージなしの書き込みは `503` です。クエリまたは書き込み障害では内部詳細を含まない安全な一般エラーを返します。クエリおよびスキーマ障害はホストロガーへ記録します。

### 永続化とプライバシー

アカウントメトリクスは公開された `auth:accountStore` Capability を利用し、アカウントレコードを複製しません。カスタムイベントは、ID、イベントタイプ、任意のアカウント ID、シリアライズ済みメタデータ、作成時刻とともにモジュール所有の `sample_analytics_events` テーブルへ保存されます。現在 API から作成するイベントのアカウント ID は null です。最近のイベント応答はメタデータを除外し、概要はイベントタイプと null でないアクターを集計します。

モジュールは外部の分析プロバイダーへ接続しません。適切なイベント名の定義、メタデータの最小化、モジュールテーブルへの保持要件の適用、および管理アクセスの制限は運用者の責任です。

### CLI 契約

`modules:analytics:metrics`、`modules:analytics:series [days]`、`modules:analytics:eventSummary [days]`、`modules:analytics:activityLog [limit]` は対応する認証済みモジュールルートを呼び出します。`modules:analytics:activityLog:record <event-type> [meta-json]` は POST 前に任意のメタデータを JSON として解析します。不正な JSON と必須引数の欠落は CLI が報告します。

### 運用検証

パッケージ対象ファイルを変更した後は、次を実行します。

```sh
npm install
npm test
npm run lint
npm run manifest:hashes
npm run check:manifest
git diff --check
```

`npm run manifest:hashes` は SHA-256 ダイジェストで `manifest.files` を再構築し、リポジトリの Prettier 設定でマニフェストを整形します。`npm run check:manifest` はバージョン、エントリポイント、ルート、パッケージパス、ファイルダイジェストを検証します。

Cognis がモジュールをアンインストールする際、コンテンツの削除を選択すると、モジュール所有の分析イベントがすべて削除されます。コンテンツの削除を選択しない場合、それらのイベントは保持されます。クリーンアップ操作は、イベントのペイロードを含めずにホストのロガーへ記録されます。

### 所有するアクションフロー

アカウントメトリクスと登録系列は`auth:accountStore.list()`と`getInfo()`を利用し、他のコンポーネントのテーブルを直接参照しません。`db:executor`を使用するのはモジュール所有のイベントのみです。

HTTP操作は、検証・実行・表示のステージを持つモジュール所有のctxフローを通じて実行します。テストはこれらのステージを実行し、検証やスキーマ初期化が失敗した場合に保存が行われないことを確認します。

### 送信待ちと同意

Analytics は `POST /api/v1/modules/analytics/activity` とブラウザーフロー `analytics:recordActivity` で認証済みの活動を記録します。アカウント別の冪等キーで重複を防ぎ、元の発生時刻を維持します。移動と Study 操作には安全なスカラーメタデータ（`component`、`action`、`result`、`count`、`durationMs`）のみを含め、その他のデータは保存前に拒否します。レポートのアカウントはハッシュ化されます。無効化すると送信処理とリスナーを解除します。

ホストは ctx 経由で `offline:outbox`、`offline:state`、`offline:accessPolicy` を提供します。各コンポーネントはプロバイダーの有効期間中に送信処理を登録し、安定した操作 ID を `offline:enqueue` に渡します。`offline:flush` が認可と送信を行います。永続キューはアカウント別で最大 1,000 件・1 MB・7 日間、トークンは保存しません。元の ID と時刻を維持し、一時的な失敗を再試行し、確認済みまたは恒久的に拒否された項目を削除します。拒否は翻訳済みの警告で通知します。ログアウトで当該アカウントのキューを消去し、他のアカウントのデータは送信しません。オフラインモードを無効にすると新規保存を停止します。既存の項目はオンラインで送信できます。

### バックグラウンド送信と警告

Analytics はホストの送信キューに `protectOnClose: false` を指定して登録します。ナビゲーションと活動のデータは永続キューに維持し、手動の接続確認を含む認可済み復旧後に送信しますが、ブラウザーの終了警告は発生させません。ユーザー編集には引き続きホストの既定の保護を適用します。更新されたホストの終了警告分類契約が必要です。

### アカウント活動の削除

ライフサイクルに紐付く `analytics:deleteAccountActivity` フックは、`deprovision-user` の `cleanup-dependencies` を拡張します。アカウントの削除が永続化された後、スキーマの準備を待ち、削除された識別情報のダイジェストに一致するイベントのみを削除します。認証済み活動の記録と同じ SHA-256 導出を使用します。他のアカウントと匿名の管理者イベントは保持されます。無効化、アーカイブ、拒否された削除要求では活動を保持します。失敗は記録して呼び出し元に伝え、再有効化の前にホストがモジュールの終了処理でフックを解除します。

プロバイダーテストでは公開契約、4 言語の翻訳、利用条件、失敗時の後処理、未対応ホストバージョンの拒否を確認します。

### グラフを読む前に更新

期間を選び、「更新」を押すまでを期間設定の練習として案内します。すべてのレポート取得とレスポンスの解析が成功し、レポートを描画してから次へ進みます。選択の変更だけでは進まず、取得の失敗やセクションを閉じた後の処理完了でも進みません。失敗した場合は操作を再試行でき、更新中は期間の選択と更新ボタンを一時的に無効にします。

### 送信応答の検証

Analytics は、保存済みイベントの ID を含む、リダイレクトのない正常な JSON 応答を受け取った場合のみ、キュー内の活動を送信済みとします。HTML、空または不正な本文、ID の欠落は再試行可能な 502 相当の送信エラーとなり、次の試行でも元のイベント識別情報を保持します。不正な JSON は安全なステータス情報とともに記録し、応答本文は記録しません。

## セキュリティ

集計レポートには管理者権限が必要です。認証済みの活動記録は検証済みの認証情報から主体を決め、制限された安全なメタデータだけを受け付けます。レポートには生のアカウント ID ではなくダイジェストを使います。保持と削除は自身のイベントだけを対象とし、他のアカウント情報やアプリのレコードを維持します。

## リファレンス

- [manifest.json](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/blob/HEAD/manifest.json)
- [bootstrap.js](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/blob/HEAD/bootstrap.js)
- [Cognis](https://github.com/Cognis-Labs-HQ/Cognis/blob/HEAD/src/docs/modules/external/TECHNICAL.en.md)

- [ホストのモジュール・文書標準](https://github.com/Cognis-Labs-HQ/Cognis/blob/HEAD/src/docs/standard/TECHNICAL.ja.md)
