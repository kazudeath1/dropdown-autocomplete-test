<script setup lang="ts">
interface City {
  name: string
  code: string
  country: string
}

// --- 文字列配列 ---
const cityNames = [
  'Tokyo',
  'Osaka',
  'Nagoya',
  'Sapporo',
  'Fukuoka',
  'Kyoto',
  'Yokohama',
  'Kobe',
  'Sendai',
  'Hiroshima',
]

const acStringValue = ref('')
const acStringSuggestions = ref<string[]>([])

function searchCityString(event: { query: string }) {
  const query = event.query.toLowerCase()
  acStringSuggestions.value = query
    ? cityNames.filter((c) => c.toLowerCase().includes(query))
    : [...cityNames]
}

const selectStringValue = ref('')

// --- オブジェクト配列 ---
const cityObjects: City[] = [
  { name: 'Tokyo', code: 'TYO', country: 'Japan' },
  { name: 'Osaka', code: 'OSA', country: 'Japan' },
  { name: 'Nagoya', code: 'NGO', country: 'Japan' },
  { name: 'Sapporo', code: 'SPK', country: 'Japan' },
  { name: 'Fukuoka', code: 'FUK', country: 'Japan' },
  { name: 'Kyoto', code: 'KYO', country: 'Japan' },
  { name: 'Yokohama', code: 'YOK', country: 'Japan' },
  { name: 'Kobe', code: 'KOB', country: 'Japan' },
  { name: 'Sendai', code: 'SDJ', country: 'Japan' },
  { name: 'Hiroshima', code: 'HIJ', country: 'Japan' },
]

const acObjectValue = ref<City | null>(null)
const acObjectSuggestions = ref<City[]>([])

function searchCityObject(event: { query: string }) {
  const query = event.query.toLowerCase()
  acObjectSuggestions.value = query
    ? cityObjects.filter((c) => c.name.toLowerCase().includes(query))
    : [...cityObjects]
}

const selectObjectValue = ref<City | null>(null)

// --- 候補のみ選択可 (forceSelection) ---
const acForceStringValue = ref('')
const acForceSuggestions = ref<string[]>([])

function searchCityForce(event: { query: string }) {
  const query = event.query.toLowerCase()
  acForceSuggestions.value = query
    ? cityNames.filter((c) => c.toLowerCase().includes(query))
    : [...cityNames]
}

const selectForceValue = ref('')

const acForceObjectValue = ref<City | null>(null)
const acForceObjectSuggestions = ref<City[]>([])

function searchCityForceObject(event: { query: string }) {
  const query = event.query.toLowerCase()
  acForceObjectSuggestions.value = query
    ? cityObjects.filter((c) => c.name.toLowerCase().includes(query))
    : [...cityObjects]
}

const selectForceObjectValue = ref<City | null>(null)

function formatValue(val: unknown): string {
  if (!val) return '(なし)'
  if (typeof val === 'string') return val
  if (typeof val === 'object' && val !== null) return JSON.stringify(val, null, 2)
  return String(val)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <h1 class="text-2xl font-bold mb-8">
      PrimeVue: AutoComplete vs Select (editable) 比較
    </h1>

    <!-- 文字列配列セクション -->
    <h2 class="text-xl font-bold mb-4 text-gray-800">1. 文字列配列 (string[])</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <!-- AutoComplete (string) -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold mb-4">AutoComplete</h3>
        <p class="text-sm text-gray-500 mb-4">
          テキスト入力でフィルタリングされた候補を表示。自由入力も可能。
        </p>
        <AutoComplete
          v-model="acStringValue"
          :suggestions="acStringSuggestions"
          placeholder="都市名を入力..."
          dropdown
          @complete="searchCityString"
          class="w-full"
        />
        <p class="mt-3 text-sm text-gray-600">
          選択値: <code class="bg-gray-100 px-1 rounded">{{ acStringValue || '(なし)' }}</code>
        </p>
      </div>

      <!-- Select editable (string) -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold mb-4">Select (editable)</h3>
        <p class="text-sm text-gray-500 mb-4">
          ドロップダウンから選択、またはテキストを直接入力可能。
        </p>
        <Select
          v-model="selectStringValue"
          :options="cityNames"
          editable
          placeholder="都市名を選択/入力..."
          class="w-full"
        />
        <p class="mt-3 text-sm text-gray-600">
          選択値: <code class="bg-gray-100 px-1 rounded">{{ selectStringValue || '(なし)' }}</code>
        </p>
      </div>
    </div>

    <!-- オブジェクト配列セクション -->
    <h2 class="text-xl font-bold mb-4 text-gray-800">2. オブジェクト配列 (City[])</h2>
    <p class="text-sm text-gray-500 mb-4">
      <code class="bg-gray-100 px-1 rounded">{{ '{ name, code, country }' }}</code> 形式のオブジェクトを使用。
      <code class="bg-gray-100 px-1 rounded">optionLabel="name"</code> で表示名を指定。
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <!-- AutoComplete (object) -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold mb-4">AutoComplete</h3>
        <p class="text-sm text-gray-500 mb-4">
          optionLabel でオブジェクトの表示フィールドを指定。v-model にはオブジェクト全体がバインドされる。
        </p>
        <AutoComplete
          v-model="acObjectValue"
          :suggestions="acObjectSuggestions"
          optionLabel="name"
          placeholder="都市名を入力..."
          dropdown
          @complete="searchCityObject"
          class="w-full"
        />
        <div class="mt-3 text-sm text-gray-600">
          選択値:
          <pre class="bg-gray-100 px-2 py-1 rounded mt-1 text-xs overflow-auto">{{ formatValue(acObjectValue) }}</pre>
        </div>
      </div>

      <!-- Select editable (object) -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold mb-4">Select (editable)</h3>
        <p class="text-sm text-gray-500 mb-4">
          optionLabel で表示名、optionValue を省略するとオブジェクト全体がバインドされる。
        </p>
        <Select
          v-model="selectObjectValue"
          :options="cityObjects"
          optionLabel="name"
          editable
          placeholder="都市名を選択/入力..."
          class="w-full"
        />
        <div class="mt-3 text-sm text-gray-600">
          選択値:
          <pre class="bg-gray-100 px-2 py-1 rounded mt-1 text-xs overflow-auto">{{ formatValue(selectObjectValue) }}</pre>
        </div>
      </div>
    </div>

    <!-- 候補のみ選択可セクション -->
    <h2 class="text-xl font-bold mb-4 text-gray-800">3. 候補のみ選択可 (forceSelection)</h2>
    <p class="text-sm text-gray-500 mb-4">
      AutoComplete: <code class="bg-gray-100 px-1 rounded">forceSelection</code> を指定。候補にない値はフォーカスアウト時にクリアされる。<br>
      Select: <code class="bg-gray-100 px-1 rounded">editable</code> を外す（デフォルトで候補のみ）。
    </p>

    <h3 class="text-lg font-semibold mb-3 text-gray-700">3-1. 文字列配列</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h4 class="font-semibold mb-4">AutoComplete <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">forceSelection</span></h4>
        <p class="text-sm text-gray-500 mb-4">
          候補にない文字を入力してフォーカスを外すと値がクリアされる。
        </p>
        <AutoComplete
          v-model="acForceStringValue"
          :suggestions="acForceSuggestions"
          placeholder="都市名を入力..."
          dropdown
          forceSelection
          @complete="searchCityForce"
          class="w-full"
        />
        <p class="mt-3 text-sm text-gray-600">
          選択値: <code class="bg-gray-100 px-1 rounded">{{ acForceStringValue || '(なし)' }}</code>
        </p>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <h4 class="font-semibold mb-4">Select <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">editable なし</span></h4>
        <p class="text-sm text-gray-500 mb-4">
          editable を外すと候補からのみ選択可能。自由入力不可。
        </p>
        <Select
          v-model="selectForceValue"
          :options="cityNames"
          placeholder="都市名を選択..."
          class="w-full"
        />
        <p class="mt-3 text-sm text-gray-600">
          選択値: <code class="bg-gray-100 px-1 rounded">{{ selectForceValue || '(なし)' }}</code>
        </p>
      </div>
    </div>

    <h3 class="text-lg font-semibold mb-3 text-gray-700">3-2. オブジェクト配列</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div class="bg-white rounded-lg shadow p-6">
        <h4 class="font-semibold mb-4">AutoComplete <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">forceSelection</span></h4>
        <p class="text-sm text-gray-500 mb-4">
          オブジェクト配列 + forceSelection。候補外の入力はクリアされる。
        </p>
        <AutoComplete
          v-model="acForceObjectValue"
          :suggestions="acForceObjectSuggestions"
          optionLabel="name"
          placeholder="都市名を入力..."
          dropdown
          forceSelection
          @complete="searchCityForceObject"
          class="w-full"
        />
        <div class="mt-3 text-sm text-gray-600">
          選択値:
          <pre class="bg-gray-100 px-2 py-1 rounded mt-1 text-xs overflow-auto">{{ formatValue(acForceObjectValue) }}</pre>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <h4 class="font-semibold mb-4">Select <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">editable なし</span></h4>
        <p class="text-sm text-gray-500 mb-4">
          オブジェクト配列 + editable なし。ドロップダウンからのみ選択。
        </p>
        <Select
          v-model="selectForceObjectValue"
          :options="cityObjects"
          optionLabel="name"
          placeholder="都市名を選択..."
          class="w-full"
        />
        <div class="mt-3 text-sm text-gray-600">
          選択値:
          <pre class="bg-gray-100 px-2 py-1 rounded mt-1 text-xs overflow-auto">{{ formatValue(selectForceObjectValue) }}</pre>
        </div>
      </div>
    </div>

    <!-- 比較表 -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-lg font-semibold mb-4">機能比較</h2>
      <table class="w-full text-sm border-collapse">
        <thead>
          <tr class="border-b">
            <th class="text-left py-2 pr-4">機能</th>
            <th class="text-left py-2 pr-4">AutoComplete</th>
            <th class="text-left py-2">Select (editable)</th>
          </tr>
        </thead>
        <tbody class="text-gray-700">
          <tr class="border-b">
            <td class="py-2 pr-4 font-medium">自由テキスト入力</td>
            <td class="py-2 pr-4">常に可能</td>
            <td class="py-2">editable 時のみ</td>
          </tr>
          <tr class="border-b">
            <td class="py-2 pr-4 font-medium">候補フィルタリング</td>
            <td class="py-2 pr-4">入力に応じて動的フィルタ</td>
            <td class="py-2">フィルタなし（全件表示）</td>
          </tr>
          <tr class="border-b">
            <td class="py-2 pr-4 font-medium">ドロップダウンボタン</td>
            <td class="py-2 pr-4">dropdown prop で追加可</td>
            <td class="py-2">常に表示</td>
          </tr>
          <tr class="border-b">
            <td class="py-2 pr-4 font-medium">オブジェクト使用時の v-model</td>
            <td class="py-2 pr-4">オブジェクト全体</td>
            <td class="py-2">オブジェクト全体（optionValue 省略時）</td>
          </tr>
          <tr class="border-b">
            <td class="py-2 pr-4 font-medium">主な用途</td>
            <td class="py-2 pr-4">検索・サジェスト</td>
            <td class="py-2">固定リスト＋自由入力</td>
          </tr>
          <tr>
            <td class="py-2 pr-4 font-medium">非候補値の許可</td>
            <td class="py-2 pr-4">デフォルトで許可</td>
            <td class="py-2">editable 時に許可</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
