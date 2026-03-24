<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';
import type { Recordable } from '@vben/types';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { nextTick } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';
import { getPopupContainer, listToTree } from '@vben/utils';

import { Popconfirm, Space } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { recipeTagList, recipeTagRemove } from '#/api/sk/recipeTag';
import { columns, querySchema } from './data';
import recipeTagDrawer from './recipeTag-drawer.vue';

const formOptions: VbenFormProps = {
  commonConfig: {
    labelWidth: 80,
  },
  schema: querySchema(),
  wrapperClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

const gridOptions: VxeGridProps = {
  columns,
  height: 'auto',
  keepSource: true,
  pagerConfig: {
    enabled: false,
  },
  proxyConfig: {
    ajax: {
      query: async (_, formValues = {}) => {
        const resp = await recipeTagList({
          ...formValues,
        });
        const treeData = listToTree(resp, {
          id: 'tagId',
          pid: 'parentId',
          children: 'children',
        });
        return { rows: treeData };
      },
      querySuccess: () => {
        nextTick(() => {
          expandAll();
        });
      },
    },
  },
  sortConfig: {
    defaultSort: { field: 'sortNum', order: 'asc' },
  },
  rowConfig: {
    keyField: 'tagId',
  },
  treeConfig: {
    parentField: 'parentId',
    rowField: 'tagId',
    transform: false,
  },
};

const [BasicTable, tableApi] = useVbenVxeGrid({ formOptions, gridOptions });
const [RecipeTagDrawer, drawerApi] = useVbenDrawer({
  connectedComponent: recipeTagDrawer,
});

function handleAdd(row?: Recordable<any>) {
  drawerApi.setData({ parentId: row?.tagId });
  drawerApi.open();
}

async function handleEdit(row: Recordable<any>) {
  drawerApi.setData({ tagId: row.tagId });
  drawerApi.open();
}

async function handleDelete(row: Recordable<any>) {
  await recipeTagRemove(row.tagId);
  await tableApi.query();
}

function expandAll() {
  tableApi.grid?.setAllTreeExpand(true);
}

function collapseAll() {
  tableApi.grid?.setAllTreeExpand(false);
}
</script>

<template>
  <Page :auto-content-height="true">
    <BasicTable>
      <template #toolbar-actions>
        <span class="pl-[7px] text-[16px]">菜谱标签</span>
      </template>
      <template #toolbar-tools>
        <Space>
          <a-button @click="collapseAll">
            {{ $t('pages.common.collapse') }}
          </a-button>
          <a-button @click="expandAll">
            {{ $t('pages.common.expand') }}
          </a-button>
          <a-button
            type="primary"
            v-access:code="['sk:recipeTag:add']"
            @click="handleAdd()"
          >
            {{ $t('pages.common.add') }}
          </a-button>
        </Space>
      </template>
      <template #action="{ row }">
        <Space>
          <ghost-button
            v-access:code="['sk:recipeTag:edit']"
            @click.stop="handleEdit(row)"
          >
            {{ $t('pages.common.edit') }}
          </ghost-button>
          <ghost-button
            v-access:code="['sk:recipeTag:add']"
            @click.stop="handleAdd(row)"
          >
            新增子项
          </ghost-button>
          <Popconfirm
            :get-popup-container="getPopupContainer"
            placement="left"
            title="确认删除？"
            @confirm="handleDelete(row)"
          >
            <ghost-button
              danger
              v-access:code="['sk:recipeTag:remove']"
              @click.stop=""
            >
              {{ $t('pages.common.delete') }}
            </ghost-button>
          </Popconfirm>
        </Space>
      </template>
    </BasicTable>
    <RecipeTagDrawer @reload="tableApi.query()" />
  </Page>
</template>
